import React from 'react';

export default function Dashboard() {
  return (
    <div style={{padding:'24px',fontFamily:'Segoe UI'}}>
      <h1>Restaurant Dashboard</h1>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'16px',marginTop:'24px'}}>
        {[
          ['Total Orders','120'],
          ['Revenue','$12,450'],
          ['Payments','98'],
          ['Menu Items','45']
        ].map(([title,val])=>(
          <div key={title} style={{background:'#fff',padding:'20px',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,.1)'}}>
            <h3>{title}</h3>
            <p style={{fontSize:'28px',fontWeight:'bold'}}>{val}</p>
          </div>
        ))}
      </div>

      <h2 style={{marginTop:'32px'}}>Recent Orders</h2>
      <table style={{width:'100%',borderCollapse:'collapse'}}>
        <thead>
          <tr>
            {['Order ID','Customer','Amount','Status'].map(h=>(
              <th key={h} style={{border:'1px solid #ddd',padding:'10px',background:'#f5f5f5'}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{border:'1px solid #ddd',padding:'10px'}}>101</td>
            <td style={{border:'1px solid #ddd',padding:'10px'}}>John</td>
            <td style={{border:'1px solid #ddd',padding:'10px'}}>$32.50</td>
            <td style={{border:'1px solid #ddd',padding:'10px'}}>Completed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
