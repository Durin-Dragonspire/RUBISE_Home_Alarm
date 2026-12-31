from __future__ import annotations

import asyncio
import unittest

from runtime_deadline import await_started_operation, finish_once_started, finish_requests


class RuntimeDeadlineTests(unittest.IsolatedAsyncioTestCase):
    async def test_timeout_does_not_cancel_started_operation(self):
        release = asyncio.Event()
        started = asyncio.Event()

        async def operation():
            started.set()
            await release.wait()
            return "late-success"

        task = asyncio.create_task(operation())
        with self.assertRaises(asyncio.TimeoutError):
            await await_started_operation(None, task, timeout=0.01)
        await started.wait()
        self.assertFalse(task.done())
        self.assertFalse(task.cancelled())
        release.set()
        self.assertEqual(await task, "late-success")

    async def test_result_is_returned_before_deadline(self):
        result = await await_started_operation(
            None, asyncio.sleep(0, result="ok"), timeout=1.0
        )
        self.assertEqual(result, "ok")

    async def test_a_request_is_finished_after_its_browser_left(self):
        saved, heard, disk = [], [], asyncio.Event()

        class SensorView:
            async def get(self, request):
                return request

            async def post(self, request, *, target=""):
                saved.append(target)
                await disk.wait()
                heard.append(target)
                return request

        read = SensorView.get
        finish_requests(finish_requests(SensorView))
        self.assertIs(SensorView.get, read)
        request = asyncio.create_task(SensorView().post("body", target="front_door"))
        await asyncio.sleep(0)
        await asyncio.sleep(0)
        request.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await request
        self.assertEqual((saved, heard), (["front_door"], []))
        disk.set()
        await asyncio.sleep(0.01)
        self.assertEqual(heard, ["front_door"])
        self.assertEqual(await SensorView().post("body", target="window"), "body")

    async def test_nested_work_stays_in_the_task_that_owns_the_transaction(self):
        async def outer():
            owner = asyncio.current_task()

            async def inner():
                return asyncio.current_task() is owner
            return await finish_once_started(inner)

        self.assertTrue(await finish_once_started(outer))

    async def test_errors_reach_the_caller_or_the_log(self):
        release = asyncio.Event()

        async def fails():
            await release.wait()
            raise ValueError("disk full")

        request = asyncio.create_task(finish_once_started(fails))
        await asyncio.sleep(0)
        await asyncio.sleep(0)
        request.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await request
        with self.assertLogs("runtime_deadline", "ERROR"):
            release.set()
            await asyncio.sleep(0.01)
        with self.assertRaisesRegex(ValueError, "disk full"):
            await finish_once_started(fails)
