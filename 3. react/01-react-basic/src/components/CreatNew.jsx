import React, { useState, useRef } from "react";
import { Button } from "./UI/Button/Button";
import { Input } from "./UI/Input/Input";
import { newsPost } from "../newsPost";
import News from "./News";

const CreateNews = () => {
  // const Title = useRef()
  // const Form = useRef()

  const [error, setError] = useState()
  const [posts, setPost] = useState(newsPost);
  const [show, setShow] = useState(false);
  const [inp, setInp] = useState({Title: '', Form: ''})
  const input = useRef({Title: '', Form: ''})

  function addNewNews(index) {
    const title = inp.Title.trim();
    const body = inp.Form.trim();
    if(!title && !body){
      setError("Ты дажен не чего не написал ТЫ ИДИОТ?");
    } else {
    setPost([...posts, {title, body, number: index}]);
    setError("");  
    }
    setShow(false);
    setInp({ Title: "", Form: "" });
    console.log(newNews, Error.current)
  }
  
  function clickOnEnter(event){
    const title = inp.Title.trim();
    const body = inp.Form.trim();
    if (event.key === 'Enter' && (title || body)){
      event.preventDefault(); // чтобы форма не перезагружала страницу
      if (!show) {
        setShow(true); // первый Enter → показать превью
      } if (show){
        setShow(false); // второй Enter → добавить новость
      }
    }
  }


  return (
    <div className="forms">
      <form>
        <Input
          value={inp.Title}
          onChange={event => setInp({...inp, Title: event.target.value})}
          onKeyDown={clickOnEnter}
          id="InputTitle"
          placeholder="Введите заголовок"
        />
        <Input
          value={inp.Form}
          onChange={event => setInp({...inp, Form: event.target.value})}
          onKeyDown={clickOnEnter}
          id="InputForm"
          placeholder="Введите текст новости"
        />
        <Button type="button" onClick={addNewNews}>
          Create
        </Button>
      </form>
      <div className="testValue">
        <h4> {show && `Title: ${inp.Title}`}</h4>
        <p> {show && `Body: ${inp.Form}`}</p>
        <h1>{error}</h1>
      </div>
      <div className="news-list">
        {posts.map((post, index) => (
          <News number={index + 1} key={index + 1} post={post} />
        ))}
      </div>
    </div>
  );
};

export default CreateNews;
