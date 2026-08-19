import { useState, useEffect, useCallback } from 'react';
import { DEMO_VENUES } from '../data/demoVenues';

export function useQueueSim(initialVenueId = 'clinic') {
  const [selectedVenueId, setSelectedVenueId] = useState(initialVenueId);
  const [venues, setVenues] = useState(DEMO_VENUES);
  const [isAutoSimulating, setIsAutoSimulating] = useState(true);
  // Start as not joined — user should CHECK first, then JOIN
  const [userJoined, setUserJoined] = useState(false);
  const [lastEventMessage, setLastEventMessage] = useState('Select a venue to check availability');

  const currentVenue = venues.find((v) => v.id === selectedVenueId) || venues[0];

  // When switching venues, reset join state so user goes back to CHECK mode
  const handleSetSelectedVenueId = useCallback((id) => {
    setSelectedVenueId(id);
    setUserJoined(false);
    const venue = DEMO_VENUES.find((v) => v.id === id);
    if (venue) {
      setLastEventMessage(
        venue.venueState === 'none'
          ? 'No queue right now — walk in available'
          : `Current wait: ~${venue.estimatedWaitMinutes} min`
      );
    }
  }, []);

  // Helper to get number from ticket string e.g. "A-42" -> 42
  const parseTicketNum = (ticketStr) => {
    const match = String(ticketStr).match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  const advanceQueue = useCallback(() => {
    setVenues((prevVenues) =>
      prevVenues.map((venue) => {
        if (venue.id !== selectedVenueId) return venue;
        if (venue.venueState === 'none') return venue; // no-op for empty queues

        const currentNum = parseTicketNum(venue.currentServing);
        const prefix = venue.currentServing.split('-')[0] || 'A';
        const nextServingNum = currentNum + 1;
        const newCurrentServing = `${prefix}-${nextServingNum}`;

        const newPeopleAhead = Math.max(0, venue.peopleAhead - 1);
        const newEstimatedWait = Math.max(0, Math.round(newPeopleAhead * venue.averageServiceTimeMinutes));

        // Derive new venueState based on queue depth
        let newVenueState = venue.venueState;
        let status = venue.status;
        let statusType = venue.statusType;

        if (newPeopleAhead === 0) {
          newVenueState = 'none';
          status = 'No Wait';
          statusType = 'success';
        } else if (newPeopleAhead <= 2) {
          newVenueState = 'short';
          status = 'Head Over Soon';
          statusType = 'warning';
        } else if (newPeopleAhead <= 5) {
          newVenueState = 'short';
          status = 'Short Wait';
          statusType = 'success';
        } else if (newPeopleAhead <= 8) {
          newVenueState = 'moderate';
          status = 'Moderate Wait';
          statusType = 'warning';
        } else {
          newVenueState = 'busy';
          status = 'Busy';
          statusType = 'danger';
        }

        const newActivity = [
          {
            ticket: newCurrentServing,
            time: 'Just now',
            action: `Called to Window ${((nextServingNum % venue.activeCounters) + 1)}`
          },
          ...venue.recentActivity.slice(0, 2)
        ];

        setLastEventMessage(
          newPeopleAhead === 0
            ? 'Queue cleared — no wait now'
            : `Ticket ${newCurrentServing} called · ${newPeopleAhead} remaining`
        );

        return {
          ...venue,
          currentServing: newCurrentServing,
          peopleAhead: newPeopleAhead,
          estimatedWaitMinutes: newEstimatedWait,
          venueState: newVenueState,
          status,
          statusType,
          recentActivity: newActivity,
          lastUpdated: 'Just now'
        };
      })
    );
  }, [selectedVenueId]);

  const resetQueue = useCallback(() => {
    const original = DEMO_VENUES.find((v) => v.id === selectedVenueId);
    if (!original) return;

    setVenues((prev) =>
      prev.map((v) => (v.id === selectedVenueId ? { ...original } : v))
    );
    // Reset to CHECK mode — not joined
    setUserJoined(false);
    setLastEventMessage('Queue reset to sample state');
  }, [selectedVenueId]);

  const toggleUserJoined = useCallback(() => {
    setUserJoined((prev) => {
      const nextState = !prev;
      setLastEventMessage(
        nextState ? 'Virtual ticket issued — tracking your place' : 'Queue ticket released'
      );
      return nextState;
    });
  }, []);

  // Automatic slow ticker for realistic live feeling (only for non-empty venues)
  useEffect(() => {
    if (!isAutoSimulating) return;
    if (currentVenue.venueState === 'none') return;

    const timer = setInterval(() => {
      advanceQueue();
    }, 14000);

    return () => clearInterval(timer);
  }, [isAutoSimulating, advanceQueue, currentVenue.venueState]);

  return {
    venues,
    currentVenue,
    selectedVenueId,
    setSelectedVenueId: handleSetSelectedVenueId,
    advanceQueue,
    resetQueue,
    isAutoSimulating,
    setIsAutoSimulating,
    userJoined,
    toggleUserJoined,
    lastEventMessage
  };
}
