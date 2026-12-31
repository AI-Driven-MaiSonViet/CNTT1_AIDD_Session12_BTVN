import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

const clock = `
  const RealDate = Date;
  const fixed = new Date(2031, 3, 10, 10, 0).getTime();
  globalThis.Date = class extends RealDate {
    constructor(...args) { super(...(args.length ? args : [fixed])); }
    static now() { return fixed; }
  };
`;

let app;
before(async () => {
  app = await startTestServer({NODE_OPTIONS: '--import=data:text/javascript,' + encodeURIComponent(clock)});
});
after(async () => { if (app) await app.stop(); });

const refusal = {status: 409, body: {error: 'Không thể hủy lịch đã bắt đầu hoặc đã qua'}};
const cancel = (id, scope = 'single') => app.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope});

async function createBooking(options) {
  assert.equal((await app.book(options)).status, 201);
  return (await app.listBookings()).find((row) => row.title === options.title);
}

test('hủy lịch tương lai giải phóng chỗ nhưng lịch hôm qua bị từ chối', async () => {
  const future = await createBooking({title: 'Lịch sau mốc', date: '2031-04-11'});
  const past = await createBooking({title: 'Lịch trước mốc', date: '2031-04-09'});
  assert.deepEqual(await cancel(future.id), {
    status: 200,
    body: {ok: true, id: future.id, status: 'cancelled', cancelledIds: [future.id]},
  });
  assert.deepEqual((await app.listBookings()).find((row) => row.id === future.id), {...future, status: 'cancelled'});
  assert.equal((await app.book({title: 'Dùng lại giờ đã hủy', date: future.date})).status, 201);

  assert.deepEqual(await cancel(past.id), refusal);
  assert.deepEqual((await app.listBookings()).find((row) => row.id === past.id), past);
});

test('đến đúng phút bắt đầu thì không hủy được', async () => {
  const booking = await createBooking({
    title: 'Bắt đầu lúc 10h', date: '2031-04-10', startTime: '10:00', endTime: '11:00',
  });
  assert.deepEqual(await cancel(booking.id), refusal);
  assert.deepEqual((await app.listBookings()).find((row) => row.id === booking.id), booking);
});

test('hủy chuỗi chỉ chấp nhận mốc tương lai và giữ các buổi trước mốc', async () => {
  const first = await createBooking({
    title: 'Lịch tuần của nhóm', date: '2031-04-03', repeatWeekly: true, weeks: 4,
    startTime: '13:00', endTime: '14:00',
  });
  const readSeries = async () => (await app.listBookings()).filter((row) => row.seriesId === first.seriesId);
  const original = await readSeries();
  assert.equal(original.length, 4);
  assert.deepEqual(await cancel(first.id, 'following'), refusal);
  assert.deepEqual(await readSeries(), original);

  const anchor = original[2];
  const ids = original.slice(2).map((row) => row.id);
  assert.deepEqual(await cancel(anchor.id, 'following'), {
    status: 200,
    body: {ok: true, id: anchor.id, status: 'cancelled', cancelledIds: ids},
  });
  assert.deepEqual(await readSeries(), original.map((row) =>
    ids.includes(row.id) ? {...row, status: 'cancelled'} : row));
});
