import moment from 'moment';

export const dataSource = [
 {
    title: 'Пример события 1',
    start: new Date(),
    end: new Date(moment().add(1, 'hours').toDate()),
 },
 {
    title: 'Пример события 2',
    start: new Date(moment().add(2, 'hours').toDate()),
    end: new Date(moment().add(3, 'hours').toDate()),
 },
]