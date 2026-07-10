import { EventModel, StringHelper } from '@bryntum/schedulerpro';
import type { BryntumSchedulerProProps } from '@bryntum/schedulerpro-react';

export class BroadcastEvent extends EventModel {
  declare episodes: number[];
  declare showType: string;
  declare barStyle: string;
  declare note: string;

  static override get fields() {
    return [
      ...super.fields,
      { name: 'episodes', type: 'array' },
      { name: 'showType', type: 'string' },
      { name: 'barStyle', type: 'string' },
      { name: 'note', type: 'string' },
    ];
  }
}

function quarterLabel(startDate: Date): string {
  const q = Math.floor(startDate.getMonth() / 3) + 1;
  const yy = String(startDate.getFullYear()).slice(-2);
  return `${q}Q${yy}`;
}

function weekLabel(startDate: Date): string {
  return `${startDate.getMonth() + 1}/${startDate.getDate()}`;
}

export const CELL_SIZE = 36;

export const schedulerProProps: BryntumSchedulerProProps = {
  startDate: new Date(2026, 11, 26),
  endDate: new Date(2027, 7, 22),
  rowHeight: CELL_SIZE,
  barMargin: 3,
  eventStyle: 'bordered',
  allowOverlap: true,
  zoomOnMouseWheel: false,
  zoomOnTimeAxisDoubleClick: false,
  hideHeaders: false,

  viewPreset: {
    base: 'weekAndDay',
    tickWidth: CELL_SIZE,
    displayDateFormat: 'LST',
    shiftUnit: 'week',
    shiftIncrement: 1,
    timeResolution: {
      unit: 'minute',
      increment: 30,
    },
    headers: [
      {
        unit: 'quarter',
        renderer: quarterLabel,
      },
      {
        unit: 'year',
        dateFormat: 'YYYY',
      },
      {
        unit: 'month',
        dateFormat: 'MMM',
      },
      {
        unit: 'week',
        renderer: weekLabel,
      },
    ],
  },

  workingTime: {
    fromDay: 0,
    toDay: 6,
    fromHour: 8,
    toHour: 12,
  },

  columns: [
    {
      text: '',
      width: 56,
      field: 'timeLabel',
      align: 'end',
    },
  ],

  groupFeature: {
    field: 'dayGroup',
    headerHeight: 28,
  },

  project: {
    autoLoad: true,
    eventModelClass: BroadcastEvent,
    transport: {
      load: {
        url: 'data/schedule.json',
      },
    },
  },

  stripeFeature: false,
  eventDragFeature: true,
  eventResizeFeature: true,
  timeRangesFeature: {
    showHeaderElements: true,
    enableResizing: false,
  },

  eventTooltipFeature: {
    align: 'b-t',
    template: ({ eventRecord }) => {
      const event = eventRecord as BroadcastEvent;
      if (event.showType === 'placeholder' || !event.note) {
        return '';
      }

      const title = StringHelper.encodeHtml(event.name.replace(/\.$/, ''));
      const note = StringHelper.encodeHtml(event.note);

      return `
        <div class="broadcast-tooltip">
          <div class="broadcast-tooltip-title">${title}</div>
          <div class="broadcast-tooltip-body">
            <span class="broadcast-tooltip-label">Note:</span>
            ${note}
          </div>
        </div>
      `;
    },
  },

  eventRenderer({ eventRecord, renderData }) {
    const event = eventRecord as BroadcastEvent;
    const style = event.barStyle ?? '';

    renderData.cls = (renderData.cls ?? '') + ` evt-${style}`;

    if (event.showType === 'placeholder') {
      if (style === 'placeholder-lk') {
        return `<span class="lk-badge">${StringHelper.encodeHtml(event.name)}</span>`;
      }
      return '';
    }

    const episodes = event.episodes ?? [];

    const episodeHtml =
      style === 'breakfast-wars'
        ? episodes
            .map(
              (num) =>
                `<span class="episode-chip teal"><span class="episode-num">${StringHelper.encodeHtml(String(num))}</span></span>`,
            )
            .join('')
        : episodes
            .map(
              (num) =>
                `<span class="episode-segment">
                  <span class="episode-triangle"></span>
                  <span class="episode-chip baking"><span class="episode-num">${StringHelper.encodeHtml(String(num))}</span></span>
                </span>`,
            )
            .join('');

    return `
      <div class="event-content">
        <span class="event-title">${StringHelper.encodeHtml(event.name)}</span>
        ${episodes.length ? `<div class="episode-row">${episodeHtml}</div>` : ''}
      </div>
    `;
  },
};
