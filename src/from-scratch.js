const coolGreeting = (person) => {
  let coolDude = person.name.toUpperCase()
  if (person.isCool === true) {
    return `What is UP ${coolDude}? How you been doin'?`
  } else {
    return `Greetings ${person.name}, how have you been lately?`
  }
};

const haveBirthday = (person) => {
  const yearUp = person.age + 1
  person.age = yearUp
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name
  person.spyHandle = spyHandle
};

const carMaker = (name, maker, year) => {
  const car = {}
  car.name = name
  car.maker = maker
  car.year = year
  car.needsOilChange = false
  return car
};

const weAreNotFriends = (person) => {
  const friendsNoMore = person.friends.pop()
  return friendsNoMore
};

const listHobbies = (person) => {
  let list = []
  for (let i = 0; i < person.hobbies.length; i++) {
    list.push([`Sara likes ${person.hobbies[i]}`])
  }
  console.log(list)
};

const getNextOpponent = (team) => {
  let value = Object.values(team.matches)
  console.log(value.teamName)
  for (let i = 0; i < keys.length; i++) {
    if (value.teamName = 'teamName') {
      return value[0].teamName
    } else {
      return null
    }
  }
};

const listAllKeys = (obj) => {
  const keys = Object.keys(obj)
  return keys
};

const listAllValues = (obj) => {
  const value = Object.values(obj)
  return value
};

const convertToMatrix = (arr) => {
  const matrix = []
  const keys = Object.keys(arr[0])
  const value = Object.values(arr[0])
  matrix.push(keys)
  for (let i = 0; i < arr.length; i++) {
    const column = value[i]
    matrix.push(column)
  }
  return matrix
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
