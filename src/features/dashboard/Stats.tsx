import Stat from './Stat';
import { HiOutlineBriefcase, HiOutlineChartBar } from 'react-icons/hi';
import { HiOutlineBanknotes, HiOutlineCalendarDays } from 'react-icons/hi2';
import { formatCurrency } from '../../utils/helpers';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Stats({ bookings, confirmedStays, numDays, cabinCount }: any) {
  const numBookings = bookings.length;

  const sales = confirmedStays.reduce(
    (acc: number, curr: { totalPrice: number }) => acc + curr.totalPrice,
    0,
  );

  const checkIns = confirmedStays.length;

  // Occupancy Rate = num checked in nights / all available nights(num days * num cabins)
  const allAvailableNights = numDays * cabinCount;
  const occupancyRate =
    confirmedStays.reduce(
      (acc: number, curr: { numNights: number }) => acc + curr.numNights,
      0,
    ) / allAvailableNights;

  return (
    <>
      <Stat
        title="Bookings"
        color="blue"
        icon={<HiOutlineBriefcase />}
        value={numBookings}
      />
      <Stat
        title="Sales"
        color="green"
        icon={<HiOutlineBanknotes />}
        value={formatCurrency(sales)}
      />
      <Stat
        title="Check ins"
        color="indigo"
        icon={<HiOutlineCalendarDays />}
        value={checkIns}
      />
      <Stat
        title="Occupancy rate"
        color="yellow"
        icon={<HiOutlineChartBar />}
        value={Math.round(occupancyRate * 100) + '%'}
      />
    </>
  );
}

export default Stats;
