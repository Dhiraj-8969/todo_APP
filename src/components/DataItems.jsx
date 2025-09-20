import Item from "./Item";

function DataItems({dataitem,onUpdateClick,ondeleteClick }) {
  return (
    <>
      {dataitem.map((item) => (
        <Item key={item} task={item.Work} date={item.date} onUpdateClick={onUpdateClick} ondeleteClick={ondeleteClick} />
      ))}
    </>
    
  )
}
export default DataItems;