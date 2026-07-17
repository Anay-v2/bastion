import type { Job, Person } from './types'

export function getRandomPeople(n: number): Person[] {
  if (n < 160) return []
  const arr: Person[] = []
  for (let i = 0; i < 50; i++) {
    arr.push(randomBanda('Defence'))
  }
  for (let i = 0; i < 50; i++) {
    arr.push(randomBanda('Medical'))
  }
  for (let i = 0; i < 20; i++) {
    arr.push(randomBanda('Power'))
  }
  for (let i = 0; i < 20; i++) {
    arr.push(randomBanda('Water'))
  }
  for (let i = 0; i < 20; i++) {
    arr.push(randomBanda('Comms'))
  }
  for (let i = 0; i < n - 160; i++) {
    arr.push(randomBanda('Unemployed'))
  }
  return arr
}
const females = `Emma
Olivia
Sophia
Charlotte
Amelia
Isabella
Mia
Grace
Hannah
Emily
Chloe
Lily
Ella
Zoe
Scarlett
Natalie
Victoria
Sarah
Anna
Julia
Lucy
Ava
Claire
Alice
Rachel
Neha`.split('\n')
const males = `James
Michael
John
David
Robert
William
Daniel
Matthew
Andrew
Thomas
Joseph
Christopher
Anthony
Ryan
Nicholas
Benjamin
Samuel
Nathan
Alexander
Ethan
Jack
Lucas
Noah
Adam
Leo
Bunty
Rahul
Rohan
Saksham
Matt
Jordan
Chris
Tom
Ben`.split('\n')
const last = `Smith
Johnson
Brown
Williams
Jones
Miller
Davis
Wilson
Taylor
Anderson
Thomas
Moore
Martin
Jackson
White
Harris
Clark
Lewis
Walker
Young
King
Scott
Green
Baker
Adams
Hill
Campbell
Mitchell
Turner
Parker
Yadav
Sharma`.split('\n')
export function randomBanda(job: Job): Person {
  const g = Math.random() > 0.5 // Men are true
  return {
    name:
      ((g
        ? males[Math.floor(Math.random() * males.length)]
        : females[Math.floor(Math.random() * females.length)]) || '') +
      ' ' +
      last[Math.floor(Math.random() * last.length)],
    gender: g ? 'm' : 'f',
    age: Math.floor(18 + Math.random() * 100),
    infected: false,
    injured: false,
    for: 0,
    work: job,
    alive: true,
    prog: true,
  }
}
