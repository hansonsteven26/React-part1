const Header = (props) => {
  return (
    <div>
      <h1>{props.course}</h1>
    </div>
  )
}

const Content = () => {
  const courses = [
    { name: 'Fundamentals of React', exercises: 10 },
    { name: 'Using props to pass data', exercises: 7 },
    { name: 'State of a component', exercises: 14 }
  ]
  return (
    <div>
      <p>
        {courses.map((course, index) => (
          <p key={index}>
            {course.name} {course.exercises}
          </p>
        ))}
      </p>
    </div>
      )
  }

const Total = () => {
  const total = Content().courses.reduce((sum, course) => sum + course.exercises, 0)
  console.log("Total:", total)
  return (
    <p>Number of exercises {total}</p>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  

  return (
    <div>
      <Header course={course} />
      <Content />
      <Total />
    </div>
  )
}

export default App