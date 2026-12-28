const normalize = value => String(value || '').trim().toLowerCase();

export const filterParkingSpaces = (spaces, searchValue, availableOnly) => {
  const search = normalize(searchValue);
  return spaces.filter(space => (
    (!availableOnly || Number(space.availableSpots) > 0)
    && (!search
      || normalize(space.name).includes(search)
      || normalize(space.address).includes(search))
  ));
};

export const sortParkingSpaces = (spaces, sortBy) => [...spaces].sort((first, second) => {
  const availabilityOrder = Number(Number(second.availableSpots) > 0) - Number(Number(first.availableSpots) > 0);
  const hasDistances = Number.isFinite(Number(first.distance)) && Number.isFinite(Number(second.distance));
  const distanceOrder = hasDistances ? Number(first.distance) - Number(second.distance) : 0;

  if (sortBy === 'price') {
    return Number(first.price || 0) - Number(second.price || 0) || availabilityOrder || distanceOrder;
  }
  if (sortBy === 'distance') {
    return distanceOrder || availabilityOrder;
  }
  return availabilityOrder || distanceOrder;
});

export const filterUserBookings = (bookings, searchValue, statusFilter) => {
  const search = normalize(searchValue);
  return bookings.filter((booking) => {
    const matchesSearch = !search || [
      booking._id,
      booking.vehicleNumber,
      booking.parkingSpace?.name,
      booking.parkingSpace?.address,
    ].some(value => normalize(value).includes(search));
    const matchesStatus = statusFilter === 'all'
      || (statusFilter === 'active' && ['confirmed', 'in-progress'].includes(booking.status))
      || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
};

export const filterOwnerSpaces = (spaces, searchValue, availabilityFilter) => {
  const search = normalize(searchValue);
  return spaces.filter((space) => {
    const matchesSearch = !search || [space.name, space.address, space.description]
      .some(value => normalize(value).includes(search));
    const matchesAvailability = availabilityFilter === 'all'
      || (availabilityFilter === 'available' && space.isActive && Number(space.availableSpots) > 0)
      || (availabilityFilter === 'full' && space.isActive && Number(space.availableSpots) === 0)
      || (availabilityFilter === 'inactive' && !space.isActive);
    return matchesSearch && matchesAvailability;
  });
};
