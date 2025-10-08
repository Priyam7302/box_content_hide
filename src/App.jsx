import image1 from "../src/assets/download.jpeg"
import image2 from "../src/assets/download (1).jpeg"
import image3 from "../src/assets/download (2).jpeg"
import Box from "../src/Box"
import "./App.css"


function App() {

  return (
    <div className="boxes">
      <Box src={image1} title="heading 1" para="lorem10" />
      <Box src={image2} title="heading 2" para="lorem20"/>
      <Box src={image3} title="heading 3" para="lorem30" />
      
    </div>
  );
}
export default App



