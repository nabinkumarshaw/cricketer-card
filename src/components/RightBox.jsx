import Card from './card';
const RightBox = ({arr}) => {
  return (
    <div className='w-2/3 flex gap-2 overflow-x-auto flex-nowrap overflow-y-hidden no-scrollbar'>
       {
        arr.map((item)=>{
            return <Card image={item.image} btnNo={item.btnNo} para={item.para} btntext={item.btntext} bgcol={item.bgcol}/>
        })
       }
    </div>
  )
}

export default RightBox