let str = 'Naufal Fadhilah Muhammad Jamal';
console.log(str.split(' '));
const splits = (string, separate) => {
  let arr = [];
  let wordCurrent = '';
  let counter = 0;
  for (let i = 0; i <= string.length; i++) {
    if (string[i] == separate || i == string.length) {
      //     if (wordCurrent != '') { <- jika ingin menghapus spasi panjang
      arr[counter] = wordCurrent;
      counter++;
      wordCurrent = '';
      //     }
    } else {
      wordCurrent += string[i];
    }
  }
  return arr;
};

console.log(splits(str, ' '));
