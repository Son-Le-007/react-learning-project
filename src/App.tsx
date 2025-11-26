// import ListGroup from "./Components/ListGroup";
import Alert from "./Components/Alert";
import Button from "./Components/Button";

export default function App() {
  // let items = ["new york", "san francisco", "tokyo", "london", "paris"];
  // let heading = "cities";

  // const handleSelectItem = (item: string) => {
  //   console.log(item);
  // };
  let text = 0
  const onClick = () => {
    ++text
  }

  return (
    <div>
      {/* <ListGroup
        items={items}
        heading={heading}
        onSelectItem={handleSelectItem}
      ></ListGroup> */}
      <Button onClick={onClick}>{text}</Button>
    </div>
  );
}
