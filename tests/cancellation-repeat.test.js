import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { if (app) await app.stop(); });

const alreadyCancelled = {
  status: 409,
  body: {error: 'Lịch này đã được hủy', code: 'BOOKING_ALREADY_CANCELLED'},
};
const cancel = (id, scope = 'single') => app.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope});

test('tab cũ không thể hủy lại lịch tương lai', async () => {
  const title = 'Lịch đã hủy một lần';
  assert.equal((await app.book({title, date: '2099-08-12'})).status, 201);
  const target = (await app.listBookings()).find((row) => row.title === title);

  assert.equal((await cancel(target.id)).status, 200);
  const afterFirstCancel = await app.listBookings();
  assert.equal(afterFirstCancel.find((row) => row.id === target.id).status, 'cancelled');

  assert.deepEqual(await cancel(target.id), alreadyCancelled);
  assert.deepEqual(await app.listBookings(), afterFirstCancel);
});

test('buổi đã hủy không thể làm mốc để hủy tiếp cả chuỗi', async () => {
  const {status, body} = await app.book({
    title: 'Chuỗi còn buổi kế tiếp', date: '2099-09-10', repeatWeekly: true, weeks: 3,
  });
  assert.equal(status, 201);
  const series = (await app.listBookings()).filter((row) => row.seriesId === body.seriesId);
  assert.equal(series.length, 3);
  const [, middle, last] = series;
  assert.equal((await cancel(middle.id)).status, 200);
  const afterFirstCancel = await app.listBookings();

  assert.deepEqual(await cancel(middle.id, 'following'), alreadyCancelled);
  assert.equal(afterFirstCancel.find((row) => row.id === last.id).status, 'booked');
  assert.deepEqual(await app.listBookings(), afterFirstCancel);
});
