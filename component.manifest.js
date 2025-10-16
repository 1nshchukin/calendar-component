module.exports = {
  vendorName: 'Tanais',
  componentName: 'CalendarCard',
  componentVersion: '1.0',
  // Описание контролов, которые есть в компоненте. Реализация контролов находится в папке ./src/controls.
  controls: [
    {
      name: 'Calendar',
      loaders: [
        {
          name: 'calendar-card-loader',
          scope: 'Card'
        }
      ],
      displayNames: [
        { locale: 'en', name: 'Calendar' },
        { locale: 'ru', name: 'Календарь' },
      ]
    }
  ]
};
