import React, { useState } from 'react'

function Footer() {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const containerStyle = {
    background: '#0387a5ff',
    color: '#e6eef8',
    padding: '2.25rem 1rem',
    borderTop: '1px solid rgba(255,255,255,0.04)',
  }

  const gridStyle = {
    maxWidth: 1100,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.25rem',
    alignItems: 'start',
  }

  const logoStyle = { fontWeight: 700, fontSize: 18, color: '#fff' }
  const headingStyle = { fontSize: 15, marginBottom: 8, color: '#e6f0ff' }
  const textStyle = { color: '#c8d7ee', lineHeight: 1.5 }
  const linkStyle = { color: '#c8d7ee', textDecoration: 'none' }
  const smallMuted = { fontSize: 13, color: '#93a7c4' }

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
  }

  return (
    <footer style={containerStyle} aria-labelledby="footer-heading" className='m-5'>
      <div id="footer-heading" style={{position:'absolute',left:-9999,top:'auto',width:1,height:1,overflow:'hidden'}}>Footer</div>
      <div style={gridStyle}>
        <div>
          <div style={logoStyle}>Resume-Builder</div>
          <p style={{...textStyle, marginTop: 8}}>
            A lightweight resume builder to design modern resumes quickly. Save templates, generate PDFs, and export your work to share with employers.
          </p>
          <p style={{marginTop:12, ...smallMuted}}>© {year} Resume-Builder. All rights reserved.</p>
        </div>

        <div>
          <h4 style={headingStyle}>Quick links</h4>
          <ul style={{listStyle:'none', padding:0, margin:0}}>
            <li style={{marginBottom:8}}><a style={linkStyle} href="/">Home</a></li>
            <li style={{marginBottom:8}}><a style={linkStyle} href="/resumegenerator">Build Resume</a></li>
            <li style={{marginBottom:8}}><a style={linkStyle} href="/history">History</a></li>
            <li style={{marginBottom:8}}><a style={linkStyle} href="/about">About</a></li>
          </ul>
        </div>

        <div>
          <h4 style={headingStyle}>Contact</h4>
          <p style={textStyle}>Questions or feedback? Reach out and we’ll get back to you.</p>
          <p style={{marginTop:8}}><a style={linkStyle} href="mailto:your.email@example.com">your.email@example.com</a></p>
          <p style={{marginTop:8, ...smallMuted}}>Phone: +1 (555) 555-5555</p>
        </div>

        <div>
          <h4 style={headingStyle}></h4>
          <p style={textStyle}></p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} style={{marginTop:10, display:'flex', gap:8, flexWrap:'wrap'}}>
              <label htmlFor="footer-email" style={{position:'absolute',left:-9999,top:'auto'}}>Email address</label>
             
            </form>
          ) : (
            <p style={{marginTop:10, color:'#9fe0a8'}}>Thanks for subscribing!</p>
          )}
        </div>
      </div>

      <div style={{maxWidth:1100, margin:'1.25rem auto 0', paddingTop:12, borderTop:'1px solid rgba(255,255,255,0.03)', display:'flex', justifyContent:'space-between', gap:12, flexWrap:'wrap'}}>
        <p style={{margin:0, color:'#8fa6c6'}}></p>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" style={{color:'#c8d7ee'}} aria-label="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path fillRule="evenodd" clipRule="evenodd" d="M12 .5C5.73.5.91 5.33.91 11.6c0 4.62 2.99 8.54 7.14 9.93.52.1.71-.22.71-.49 0-.24-.01-.87-.01-1.71-2.9.63-3.52-1.4-3.52-1.4-.48-1.22-1.17-1.55-1.17-1.55-.96-.66.07-.65.07-.65 1.06.08 1.62 1.09 1.62 1.09.94 1.62 2.47 1.15 3.07.88.09-.69.37-1.15.68-1.41-2.32-.27-4.76-1.18-4.76-5.27 0-1.16.41-2.11 1.08-2.86-.11-.27-.47-1.36.1-2.84 0 0 .88-.28 2.88 1.08a9.8 9.8 0 0 1 2.62-.35c.89.01 1.79.12 2.62.35 2-.36 2.88-1.08 2.88-1.08.57 1.48.21 2.57.1 2.84.67.75 1.08 1.7 1.08 2.86 0 4.1-2.45 5-4.78 5.26.38.33.72.99.72 2 0 1.44-.01 2.6-.01 2.95 0 .27.19.6.72.49 4.15-1.4 7.14-5.31 7.14-9.93C23.09 5.33 18.27.5 12 .5z" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" style={{color:'#c8d7ee'}} aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3z" fill="#0A66C2" />
              <path d="M9 9h3.79v1.7h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.31-1.93 2.66V21H9V9z" fill="#0A66C2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
