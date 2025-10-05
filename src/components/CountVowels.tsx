

const ExampleComponent = () => {
  const CountVowel = (name: string): void =>{
for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
    
    
  }
  };
  
  return (
    <div>
      <>
      <button className="bg-amber-600 p-2" onClick={() => CountVowel("Hadia")}>Click me</button>
      </>
    </div>
  )
}

export default ExampleComponent
