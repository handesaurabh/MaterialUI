import React from 'react'
import { Button, Typography } from '@mui/material';
import Header from './components/Header';
import './App.css'
import Card from './components/MyCard';
import MyCard from './components/MyCard';

const courseList = [
  {
    img: "https://s3.amazonaws.com/creativetim_bucket/products/582/original/vision-ui-dashboard-pro-react.png?1641889224",
    heading: "MaterialUI",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt accusantium fuga nemo corrupti rem voluptatem laborum fugit vitae at quibusdam eius incidunt doloremque, illo magni similique, animi sint, amet mollitia?"
  },
  {
    img: "https://vabadus.es/images/cache/imagen_nodo/images/articulos/64b524021adc5990918944.png",
    heading: "MaterialUI",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt accusantium fuga nemo corrupti rem voluptatem laborum fugit vitae at quibusdam eius incidunt doloremque, illo magni similique, animi sint, amet mollitia?"
  }
]
const App = () => {
  return (
    <div>
      {/* <Button variant='contained'>Hello MaterialUI</Button>
      <Button variant='outlined'>Hello MaterialUI</Button>
      <Button variant='text'>Hello MaterialUI</Button>

      <Button color='success'>Hello MaterialUI</Button>
      <Button color='warning'>Hello MaterialUI</Button>
      <Button color='info'>Hello MaterialUI</Button> */}

      <Header />

      <div style={{ marginTop: '50px' }}>
        <Typography variant='h3' align='center'>
          Welcome To AccioJob
        </Typography>

        <Typography variant='body2' align='center'>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum provident dolorem recusandae assumenda minima voluptatibus dignissimos! Vitae exercitationem consectetur porro quisquam ipsam soluta reprehenderit. Eveniet minima maxime suscipit harum ullam.
        </Typography>
      </div>

      <Typography variant='h4' align='center' marginTop="25px">AMAZING COURSES !</Typography>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px", paddingBottom: "100px" }}>
        {courseList.map((course, index) => (
          <MyCard
            key={index}
            img={course.img}
            description={course.description}
            heading={course.heading}
          />
        ))}
      </div>

      <footer style={{ position: 'fixed', bottom: 0, left: 0, width: '100%' }}>
        <Typography align='center' sx={{ backgroundColor: '#1976d2', color: 'white', padding: '15px 0' }}>
          Made With MaterialUI
        </Typography>
      </footer>

    </div>
  )
}

export default App
