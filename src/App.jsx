import { Suspense } from "react";
import "./App.css";
import Countries from "./Components/Countries/Countries";
import Loading from "./Components/Loading/Loading";

const countriesPromise = fetch(
  "https://openapi.programming-hero.com/api/all"
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<Loading></Loading>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
