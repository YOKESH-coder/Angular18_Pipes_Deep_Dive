import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temp',
  standalone: true,
})
export class TemperaturePipe implements PipeTransform {
  transform(
    value: number | string,
    inputType: 'cel' | 'fah',
    outputType?: 'cel' | 'fah'
  ) {
    let val: number;

    if (typeof value === 'string') {
      val = parseFloat(value);
    } else {
      val = value;
    }

    let calculatedNum: number;
    if (inputType === 'cel' && outputType === 'fah') {
      calculatedNum = val * (9 / 5) + 32;
    } else if (inputType === 'fah' && outputType === 'cel') {
      calculatedNum = (val - 32) * (5 / 9);
    } else {
      calculatedNum = val;
    }

    let symbol: '°C' | '°F';
    if (!outputType) {
      symbol = inputType === 'cel' ? '°C' : '°F';
    } else {
      symbol = outputType === 'cel' ? '°C' : '°F';
    }

    return `${calculatedNum.toFixed(2)} ${symbol}`;
  }
}
