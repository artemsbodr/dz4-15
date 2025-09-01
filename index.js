function delayedPromise(value, delay) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise('Перший проміс', 2000),
  delayedPromise('Другий проміс', 500),
  delayedPromise('Третій проміс', 1500),
  delayedPromise('Четвертий проміс', 1000),
  delayedPromise('П’ятий проміс', 2500),
];

Promise.all(promises)
  .then(results => {
    console.log('Усі проміси успішно виконано!');
    console.log('Результати:', results);
  })
  .catch(error => {
    console.error('Один із промісів відхилено:', error);
  });


  //2


function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4001) + 1000;
  console.log(`Проміс для значення "${value}" буде вирішено через ${delay} мс.`);
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const racePromises = [
  randomDelay('А'),
  randomDelay('Б'),
  randomDelay('В'),
  randomDelay('Г'),
  randomDelay('Д'),
];

Promise.race(racePromises)
  .then(result => {
    console.log('\nПереможець:');
    console.log(`Найшвидший проміс вирішився зі значенням: "${result}"`);
  })
  .catch(error => {
    console.error('Найшвидший проміс відхилено:', error);
  });


  