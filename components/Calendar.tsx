"use client";

import Header from "@/components/Header";
import FullCalendar from "@fullcalendar/react";
import multiMonthPlugin from "@fullcalendar/multimonth";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function Calendar() {
  const events = [
    { title: "Sample Event", start: new Date().toISOString().slice(0, 10) },
  ];

  return (
    <>
      <div className=" top-4 right-4 w-70 h-70 z-50">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          headerToolbar={false} // hide toolbar if tiny
          height="100%" // fit inside container
          contentHeight="100%"
          eventClassNames={() => "bg-blue-500 text-white text-[8px] rounded"} // scale events
          dayCellClassNames={() => "text-[6px]"} // shrink day numbers
        />
      </div>
    </>
  );
}
