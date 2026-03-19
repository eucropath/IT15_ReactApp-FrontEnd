import { useState, useEffect } from "react";

export default function SchoolCalendar({ role }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [showEventForm, setShowEventForm] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [eventType, setEventType] = useState("event");
  const [eventDescription, setEventDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');

  const holidays = [
    { date: "2024-01-01", name: "New Year's Day", type: "holiday" },
    { date: "2024-02-14", name: "Valentine's Day", type: "holiday" },
    { date: "2024-03-17", name: "St. Patrick's Day", type: "holiday" },
    { date: "2024-04-01", name: "Easter", type: "holiday" },
    { date: "2024-05-01", name: "Labour Day", type: "holiday" },
    { date: "2024-05-30", name: "Memorial Day", type: "holiday" },
    { date: "2024-07-04", name: "Independence Day", type: "holiday" },
    { date: "2024-09-02", name: "Labor Day", type: "holiday" },
    { date: "2024-10-31", name: "Halloween", type: "holiday" },
    { date: "2024-11-28", name: "Thanksgiving", type: "holiday" },
    { date: "2024-12-25", name: "Christmas", type: "holiday" },
  ];

  useEffect(() => {
    loadCalendarData();
  }, []);

  const loadCalendarData = async () => {
    try {
      // Try to fetch from API, fallback to localStorage
      const stored = localStorage.getItem('school_calendar_events');
      const storedEvents = stored ? JSON.parse(stored) : [];
      setEvents([...holidays, ...storedEvents]);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load calendar:', error);
      setEvents(holidays);
      setLoading(false);
    }
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const formatDate = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toISOString().split('T')[0];
  };

  const getEventForDate = (day) => {
    const dateStr = formatDate(day);
    return events.filter(e => e.date === dateStr);
  };

  const handleAddEvent = () => {
    if (!selectedDate || !eventTitle.trim()) {
      alert("Please select a date and enter event title");
      return;
    }

    const newEvent = {
      id: Date.now(),
      date: selectedDate,
      name: eventTitle,
      type: eventType,
      description: eventDescription,
      createdBy: currentUser.username,
      createdDate: new Date().toISOString(),
    };

    const customEvents = [newEvent];
    const stored = localStorage.getItem('school_calendar_events');
    const allEvents = stored ? JSON.parse(stored) : [];
    const updated = [...allEvents, newEvent];
    localStorage.setItem('school_calendar_events', JSON.stringify(updated));
    
    setEvents([...events, newEvent]);
    setEventTitle("");
    setEventDescription("");
    setSelectedDate(null);
    setShowEventForm(false);
    setSuccessMessage(`✓ ${eventType} added successfully`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleDeleteEvent = (eventId) => {
    if (confirm("Delete this event?")) {
      const stored = localStorage.getItem('school_calendar_events');
      const allEvents = stored ? JSON.parse(stored) : [];
      const updated = allEvents.filter(e => e.id !== eventId);
      localStorage.setItem('school_calendar_events', JSON.stringify(updated));
      setEvents(events.filter(e => e.id !== eventId));
      setSuccessMessage("✓ Event deleted");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const filteredEvents = events.filter(event => {
    const query = searchQuery.toLowerCase();
    return event.name.toLowerCase().includes(query) || 
           (event.description && event.description.toLowerCase().includes(query));
  });

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  if (loading) return <div style={{ padding: "var(--spacing-lg)" }}>Loading calendar...</div>;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: "28px",
        fontWeight: 800,
        marginBottom: "8px",
      }}>📅 School Calendar</h1>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-lg)" }}>
        View important dates, holidays, events, and academic marks
      </p>

      {successMessage && (
        <div style={{
          background: "rgba(62,207,142,0.15)",
          border: "1px solid rgba(62,207,142,0.3)",
          color: "var(--green)",
          padding: "12px 16px",
          borderRadius: "6px",
          marginBottom: "var(--spacing-lg)",
        }}>
          {successMessage}
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "20px",
        marginBottom: "var(--spacing-xl)",
      }}>
        {/* Calendar Grid */}
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "20px",
        }}>
          {/* Month Navigation */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}>
            <button
              onClick={previousMonth}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              ← Previous
            </button>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 700,
              margin: 0,
            }}>
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={nextMonth}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Next →
            </button>
          </div>

          {/* Day Headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px",
            marginBottom: "8px",
          }}>
            {dayNames.map(day => (
              <div
                key={day}
                style={{
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: "12px",
                  color: "var(--muted)",
                  padding: "8px",
                }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px",
          }}>
            {emptyDays.map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {days.map(day => {
              const dateStr = formatDate(day);
              const dayEvents = getEventForDate(day);
              const isSelected = selectedDate === dateStr;
              const isToday = new Date().toISOString().split('T')[0] === dateStr;

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                  style={{
                    background: isSelected ? "var(--accent)" : isToday ? "var(--accent2)" : "var(--surface2)",
                    border: dayEvents.length > 0 ? `2px solid var(--accent)` : "1px solid var(--border)",
                    color: isSelected ? "white" : "var(--text)",
                    padding: "8px 4px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 600,
                    minHeight: "60px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s",
                    position: "relative",
                  }}
                >
                  <span>{day}</span>
                  {dayEvents.length > 0 && (
                    <span style={{
                      fontSize: "10px",
                      marginTop: "2px",
                      color: isSelected ? "white" : "var(--accent)",
                    }}>
                      • {dayEvents.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Sidebar */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}>
          {/* Add Event Form */}
          {(role === "admin" || role === "teacher") && (
            <div style={{
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "16px",
            }}>
              <h3 style={{
                fontWeight: 700,
                fontSize: "14px",
                marginBottom: "12px",
                margin: "0 0 12px 0",
              }}>
                {showEventForm ? "➖ Hide Form" : "➕ Add Event"}
              </h3>
              <button
                onClick={() => setShowEventForm(!showEventForm)}
                style={{
                  width: "100%",
                  background: "var(--accent)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  marginBottom: showEventForm ? "12px" : "0",
                }}
              >
                {showEventForm ? "Cancel" : "New Event"}
              </button>

              {showEventForm && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "var(--muted)", display: "block", marginBottom: "4px" }}>
                      Selected Date: {selectedDate || "None"}
                    </label>
                    {!selectedDate && <p style={{ fontSize: "11px", color: "var(--error)" }}>Select a date from calendar</p>}
                  </div>

                  <input
                    type="text"
                    placeholder="Event title"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                      padding: "8px",
                      borderRadius: "6px",
                      fontSize: "12px",
                    }}
                  />

                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                      padding: "8px",
                      borderRadius: "6px",
                      fontSize: "12px",
                    }}
                  >
                    <option value="event">📌 Event</option>
                    <option value="exam">📝 Exam</option>
                    <option value="deadline">⏰ Deadline</option>
                    <option value="announcement">📢 Announcement</option>
                  </select>

                  <textarea
                    placeholder="Description (optional)"
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                      padding: "8px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      minHeight: "60px",
                      fontFamily: "inherit",
                    }}
                  />

                  <button
                    onClick={handleAddEvent}
                    style={{
                      background: "var(--green)",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Save Event
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Search */}
          <div style={{
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "16px",
          }}>
            <h3 style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px", margin: "0 0 12px 0" }}>
              🔍 Search Events
            </h3>
            <input
              type="text"
              placeholder="Search by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "8px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>
      </div>

      {/* Events List */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "20px",
      }}>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "18px",
          fontWeight: 700,
          marginBottom: "16px",
          margin: "0 0 16px 0",
        }}>
          📋 {searchQuery ? "Search Results" : "All Events & Holidays"} ({filteredEvents.length})
        </h2>

        {filteredEvents.length === 0 ? (
          <p style={{ color: "var(--muted)", fontSize: "14px" }}>
            {searchQuery ? "No events found matching your search" : "No events scheduled"}
          </p>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}>
            {filteredEvents.map(event => (
              <div
                key={event.id || event.date}
                style={{
                  background: event.type === "holiday" ? "rgba(124,92,252,0.1)" : "var(--surface2)",
                  border: `1px solid ${event.type === "holiday" ? "rgba(124,92,252,0.3)" : "var(--border)"}`,
                  borderRadius: "8px",
                  padding: "16px",
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  marginBottom: "8px",
                }}>
                  <div>
                    <h4 style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      margin: "0 0 4px 0",
                      color: "var(--text)",
                    }}>
                      {event.name}
                    </h4>
                    <p style={{
                      fontSize: "12px",
                      color: "var(--muted)",
                      margin: "0",
                    }}>
                      {event.date}
                    </p>
                  </div>
                  <span style={{
                    fontSize: "11px",
                    background: `${event.type === "holiday" ? "var(--accent2)" : event.type === "exam" ? "var(--red)" : event.type === "deadline" ? "var(--yellow)" : "var(--accent)"}`,
                    color: "white",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    whiteSpace: "nowrap",
                  }}>
                    {event.type}
                  </span>
                </div>

                {event.description && (
                  <p style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    margin: "8px 0",
                    lineHeight: 1.4,
                  }}>
                    {event.description}
                  </p>
                )}

                {event.createdBy && (
                  <p style={{
                    fontSize: "11px",
                    color: "var(--muted)",
                    margin: "8px 0 0 0",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "8px",
                  }}>
                    Created by: {event.createdBy}
                  </p>
                )}

                {(role === "admin" || (role === "teacher" && event.createdBy === currentUser.username)) && event.id && (
                  <button
                    onClick={() => handleDeleteEvent(event.id)}
                    style={{
                      width: "100%",
                      background: "rgba(239,68,68,0.1)",
                      color: "#ef4444",
                      border: "1px solid rgba(239,68,68,0.3)",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      marginTop: "12px",
                    }}
                  >
                    Delete Event
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
