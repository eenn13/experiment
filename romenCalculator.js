const romanRepresentation = (num) => {
  let roman = "";
  let remain = num;

  //thousands
  let thousands = (remain - (remain % 1000)) / 1000; //M - 1,000
  for (let i = 0; i < thousands; i++) {
    roman += "M";
    remain -= 1000;
  }

  //hundreds    
   let hundreds = (remain - (remain % 100)) / 100; // C - 100  ,  D - 500
   if (hundreds === 4) {
     roman += "CD";
     remain -= 400;
   } else if (hundreds === 9) {
     roman += "CM";
     remain -= 900;
   } else {
     if (hundreds >= 5) {
        roman += "D";
        remain -= 500;
        for (let i = 0; i < hundreds - 5; i++) {
            roman += "C";
            remain -= 100;
        }
     } else {
        for (let i = 0; i < hundreds; i++) {
            roman += "C";
            remain -= 100;
        }
     }
   }


  //tens
  let tens = (remain - (remain % 10)) / 10; //X - 10,  L - 50
  if (tens === 4) {
    roman += "XL";
    remain -= 40;
  } else if (tens === 9) {
    roman += "XC";
    remain -= 90;
  } else {
    if (tens >= 5) {
      roman += "L";
      remain -= 50;
      for (let i = 0; i < tens - 5; i++) {
        roman += "X";
        remain -= 10;
      }
    } else {
      for (let i = 0; i < tens; i++) {
        roman += "X";
        remain -= 10;
      }
    }
  }




  // units     V-5    I-1
  let units = remain % 10;
  if (units === 4) {
    roman += "IV";
    remain -= 4;
  } else if (units === 9) {
    roman += "IX";
    remain -= 9;
  } else {
    if (units >= 5) {
      roman += "V";
      remain -= 5;
      for (let i = 0; i < units-5; i++) {
        roman += "I";
        remain -= 1;
      }
    } else {
      for (let i = 0; i < units; i++) {
        roman += "I";
        remain -= 1;
      }
    }
  }

  console.log('Remain: ', remain);
  return roman;
};

console.log(romanRepresentation(2008));
