import { useReviewForm } from "../../hooks/use-form";
import { Counter } from "../Counter/Counter";
import { Button } from "../app/button/button";
import { use } from "react";
import { AuthContext } from "../Auth-context/auth";

export const ReviewForm = () => {
  const {user} = use(AuthContext)
  const { form, setName, setText, setRating, clearForm } = useReviewForm();
  const { name, text, rating } = form;

  if(!user) {
    return null;
  }

  
  const decrement = () => setRating((rating - 1));
  const increment = () => setRating((rating + 1));

  return (
    <div>
      <div>
        <span>Имя</span>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div>
        <span>Текст</span>
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </div>

      <div>
        <span>Рейтинг 1 - 5</span>
        <Counter 
          value={rating} 
          increment={increment} 
          decrement={decrement} 
          min={1} 
          max={5} 
        />
      </div>

      <Button type = 'button' onClick={clearForm}>Clear</Button>

    </div>
  );
};