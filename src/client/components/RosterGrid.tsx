import React from 'react';
import { ShiftSlotCell } from './ShiftSlotCell';
import { useDateFormat } from '../context/DateFormatContext';

interface RosterGridProps {
  days: {
    date: string;
    dayOfWeek: number;
    shifts: {
      shiftDefinition: any;
      assignments: any[];
      isUnderstaffed: boolean;
    }[];
  }[];
  onAssignClick: (shiftDefId: string, date: string, shiftName: string, durationHours: number, minStaff: number, currentAssignments: any[]) => void;
  onRemoveClick: (shiftDefId: string, date: string, volunteerId?: string | null, staffId?: string | null) => void;
}

const getDayName = (dateStr: string) => {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date(dateStr));
};

export const RosterGrid: React.FC<RosterGridProps> = ({ days, onAssignClick, onRemoveClick }) => {
  const { formatDate } = useDateFormat();
  const todayStr = new Date().toISOString().split('T')[0];

  if (!days || days.length === 0) return <div>No roster data available.</div>;

  return (
    <div className="roster-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '1rem',
      width: '100%',
      overflowX: 'auto',
    }}>
      {days.map(day => {
        const isToday = day.date === todayStr;

        return (
          <div key={day.date} className="roster-day-column" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`roster-day-header ${isToday ? 'today' : ''}`} style={{ textAlign: 'center', padding: '0.5rem', borderRadius: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                <span style={{ fontWeight: 'bold' }}>{getDayName(day.date)}</span>
                {isToday && <span className="today-badge">Today</span>}
              </div>
              <div style={{ fontSize: '0.85rem' }}>{formatDate(day.date)}</div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {day.shifts.map(shift => (
                <ShiftSlotCell
                  key={`${shift.shiftDefinition.id}-${day.date}`}
                  shiftName={shift.shiftDefinition.name}
                  minStaff={shift.shiftDefinition.minStaff}
                  assignments={shift.assignments}
                  isUnderstaffed={shift.isUnderstaffed}
                  onAssignClick={() => onAssignClick(shift.shiftDefinition.id, day.date, shift.shiftDefinition.name, shift.shiftDefinition.durationHours, shift.shiftDefinition.minStaff, shift.assignments)}
                  onRemoveClick={(volunteerId, staffId) => onRemoveClick(shift.shiftDefinition.id, day.date, volunteerId, staffId)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
