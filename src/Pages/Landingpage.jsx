import { Button } from '@mui/material'
import { green } from '@mui/material/colors'
import React from 'react'
import { Link } from 'react-router-dom'
import './Landingpage.css'


function Landingpage() {
  return (
    <div>
     <section id='bg1'>
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 box py-5 border rounded mt-5 text-center">
            <h3>Design to get hired</h3>
            <h4>Your skill,Your story,Your next job - all in one.</h4>
            <Link to='/resume-generator'>
              <Button sx={{backgroundColor:'rgb(53,4,99)'}} variant='contained'>Make your Resume</Button>
            </Link>

          </div>
          <div className='col-12 col-md-4'></div>
        </div>
      </section>

      <section className='p-5'>
        <h3 className='text-center' style={{color:'blue'}}>Tools</h3>
        <div className="row">
          <div className="col-12 col-md-6 p-5">
            <h4 style={{color:'blue'}}>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards</p>
            <h4 style={{color:'blue'}}>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4 style={{color:'blue'}}>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4 style={{color:'blue'}}>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>


           


          </div>
            <div className="col-12 col-md-6 p-4">
              <img src="https://st.depositphotos.com/66293462/58821/i/450/depositphotos_588217852-stock-photo-candidate-resume-neon-icon-personnel.jpg" width={'75%'} alt="" />

            </div>
        </div>

      </section>

       <section id='bg2'></section>

       <section>
         <div className="row p-5">
          <h3 className='text-center my-3'style={{color:'blue'}}>Testimony</h3>
          <div className="col-12 col-md-6">
            <h4 style={{color:'blue'}}>Trusted by professionals worldwide.</h4> 
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>


          </div>
                  <div className="col-12 col-md-6 p-4">

                    <div className="row">
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/4035133?width=256&optimizer=image" width={'100px'} alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/3952130?width=256&optimizer=image" width={'100px'}alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://g3visas.com/news/wp-content/uploads/2024/11/no-smile-passport-photo-v2.jpg" width={'90px'}alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/4035133?width=256&optimizer=image"width={'100px'} alt="" />

                      </div>

                    </div>
                    <div className="row">
                      <div className="col-3">
                        <img src="https://g3visas.com/news/wp-content/uploads/2024/11/no-smile-passport-photo-v2.jpg" width={'90px'}alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/3952130?width=256&optimizer=image"width={'100px'} alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://g3visas.com/news/wp-content/uploads/2024/11/no-smile-passport-photo-v2.jpg"width={'90px'} alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/4035133?width=256&optimizer=image"width={'100px'} alt="" />

                      </div>

                    </div>
                    <div className="row">
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/4035133?width=256&optimizer=image" width={'100px'}alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://g3visas.com/news/wp-content/uploads/2024/11/no-smile-passport-photo-v2.jpg"width={'90px'} alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/4035133?width=256&optimizer=image"width={'100px'} alt="" />

                      </div>
                      <div className="col-3">
                        <img src="https://files.idyllic.app/files/static/3952130?width=256&optimizer=image" width={'100px'}alt="" />

                      </div>

                    </div>

                  </div>

         </div>
       </section>




    </div>
  )
}

export default Landingpage
