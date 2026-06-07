import Header from "./components/Header";
import Content from "./components/Content";

function App() {
  
  return (
      <main className="flex flex-col min-h-screen items-center justify-start bg-neutral-950 text-white">
        <Header />
        <Content />
      </main>
  );
}

export default App;