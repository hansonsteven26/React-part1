import React from 'react';

const Hello = (friend) => {
  console.log(friend)
  return (
    <div>
      <p>Hello {friend.friendName}, you are {friend.friendAge} years old.</p>
    </div>
  )
}

const App = () => {
  const friends = [
    { name: 'Matt', age: 30 },
    { name: 'Ryan', age: 25 },
    { name: 'Rachel', age: 40 }
  ]
  
  return(
    <div>
      <h1>
        `Greetings`
      </h1>
      {/* Call the Hello component and use the .map function from the friends array to print a list */}
      {friends.map((myFriend, index) => (
        <Hello key={index} friendName={myFriend.name} friendAge={myFriend.age} />
      ))}
    </div>
  )
}

export default App