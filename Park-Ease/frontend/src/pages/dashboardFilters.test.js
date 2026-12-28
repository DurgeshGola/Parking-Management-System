import {
  filterOwnerSpaces,
  filterParkingSpaces,
  filterUserBookings,
  sortParkingSpaces,
} from './dashboardFilters';

describe('parking dashboard filters', () => {
  it('filters unavailable spaces and sorts available spaces by price without mutating input', () => {
    const spaces = [
      { name: 'North', availableSpots: 2, price: 20 },
      { name: 'South', availableSpots: 0, price: 10 },
      { name: 'West', availableSpots: 1, price: 15 },
    ];

    const filtered = filterParkingSpaces(spaces, '', true);

    expect(sortParkingSpaces(filtered, 'price').map(space => space.name)).toEqual(['West', 'North']);
    expect(filterParkingSpaces(spaces, 'north', false).map(space => space.name)).toEqual(['North']);
    expect(sortParkingSpaces([
      { name: 'Farther', availableSpots: 2, distance: 4 },
      { name: 'Closer', availableSpots: 0, distance: 1 },
    ], 'distance').map(space => space.name)).toEqual(['Closer', 'Farther']);
    expect(spaces.map(space => space.name)).toEqual(['North', 'South', 'West']);
  });

  it('matches user booking text case-insensitively and groups active statuses', () => {
    const bookings = [
      { _id: 'abc123', status: 'confirmed', parkingSpace: { name: 'Central Garage' } },
      { _id: 'def456', status: 'in-progress', vehicleNumber: 'KA01AB1234' },
      { _id: 'xyz789', status: 'completed', parkingSpace: { name: 'Central Lot' } },
    ];

    expect(filterUserBookings(bookings, 'CENTRAL', 'active').map(booking => booking._id)).toEqual(['abc123']);
    expect(filterUserBookings(bookings, '', 'active').map(booking => booking._id)).toEqual(['abc123', 'def456']);
  });

  it('filters owner locations by name and availability state', () => {
    const spaces = [
      { name: 'Central Garage', isActive: true, availableSpots: 4 },
      { name: 'Central Lot', isActive: true, availableSpots: 0 },
      { name: 'West Garage', isActive: false, availableSpots: 3 },
    ];

    expect(filterOwnerSpaces(spaces, 'central', 'available').map(space => space.name)).toEqual(['Central Garage']);
    expect(filterOwnerSpaces(spaces, '', 'inactive').map(space => space.name)).toEqual(['West Garage']);
  });
});
