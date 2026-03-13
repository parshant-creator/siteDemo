import React from 'react'
import { BarChart,Bar, XAxis ,YAxis , Tooltip ,Legend } from 'recharts'
const Chart = () => {
    const data = [{
        name :"a" , sales : 400
    },{
        name :"b" , sales : 500
    },{
        name :"c" , sales : 600
    },{
        name :"d" , sales : 400
    },{
        name: "e", sales : 200
    }]
  return (
    <BarChart data={data} width={400} height={400}>
        <XAxis dataKey='name' />
        <YAxis/>
        <Tooltip/>
        <Legend />
        <Bar dataKey="sales" fill="blue" />
    </BarChart>
  )
}

export default Chart