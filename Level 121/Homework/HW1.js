function highAndLow(numbers){
  let num = numbers.split(' ').map(Number);
  
  let max = Math.max(...num)
  let min = Math.min(...num)
  
  return `${max} ${min}`
}