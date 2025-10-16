import React, { useState } from 'react';
import { Calendar, momentLocalizer, SlotInfo, Event } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import 'moment/locale/ru';
import { IRemoteComponentApi, IRemoteComponentContext } from '@directum/sungero-remote-component-types';
import { dataSource } from './calendar-data-source'

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentApi;
}

// Тип для нашего события
interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
}

const localizer = momentLocalizer(moment);
moment.locale('ru');

const App: React.FC<IProps> = ({ initialContext, api }) => {

  const [events, setEvents] = useState<CalendarEvent[]>(dataSource);

  const handleSelectSlot = ({ start }: SlotInfo) => {
    const title = window.prompt('Новый заголовок события');
    if (title) {
      const durationHours = parseInt(
        window.prompt('Введите продолжительность в часах', '0') || '0',
        10
      );
      const durationMinutes = parseInt(
        window.prompt('Введите продолжительность в минутах', '0') || '0',
        10
      );

      const durationInMinutes = durationHours * 60 + durationMinutes;
      const eventEnd = new Date(start.getTime() + durationInMinutes * 60000);

      setEvents([...events, { start, end: eventEnd, title }]);
    }
  };

  const handleSelectEvent = (event: Event) => {
    const title = window.prompt('Измените заголовок события', event.title?.toString());
    if (title) {
      setEvents(
        events.map((evt) =>
          evt === event ? { ...evt, title: title } : evt
        )
      );
    }
  };

  const handleDeleteEvent = (event: Event) => {
    if (window.confirm('Вы уверены, что хотите удалить это событие?')) {
      setEvents(events.filter((evt) => evt !== event));
    }
  };

  return (
    <div style={{ height: '100vh' }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        popup
        onDoubleClickEvent={handleDeleteEvent}
        views={['month', 'week', 'day']}
        defaultView="month"
        step={30}
        timeslots={2}
        toolbar={true}
      />
    </div>
  );
};

export default App;