import { useState } from "react";
import { useForm } from "react-hook-form";
import InputComponent from "./components/InputComponent";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      age: 18,
      'found-through': 'friend',
    }
  });

  function onFormSubmit(data) {
    console.log(data);
  }

  const watchSelectedReferrer = watch("found-through");

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <fieldset>
        <legend>Gegevens</legend>

        <InputComponent
          inputId="details-name"
          inputLabel="Naam:"
          inputType="text"
          inputName="name"
          register={register}
          errors={errors}
          validationRules={{
            required: {
              value: true,
              message: "Naam is verplicht!",
            },
            minLength: {
              value: 3,
              message: "De Naam moet minimaal 3 karakters bevatten!",
            },
          }}
        />

        {/* <label htmlFor="details-name">
          Naam:
          <input
            type="text"
            id="details-name"
            {...register("name", {
              required: "Naam is verplicht!",
              minLength: {
                value: 3,
                message: "De Naam moet minimaal 3 karakters bevatten!",
              },
            })}
          />
          {errors.name && <p>{errors.name.message}</p>}
        </label> */}

        <label htmlFor="details-age">
          Leeftijd:
          <input
            type="number"
            id="details-age"
            {...register("age", {
              required: "Leeftijd is verplicht!",
              min: {
                value: 18,
                message: "U moet boven 18 zijn!",
              },
            })}
          />
          {errors.age && <p>{errors.age.message}</p>}
        </label>
      </fieldset>

      <fieldset>
        <legend>Gevonden door</legend>
        <label htmlFor="referrer">
          Hoe heb je dit recept gevonden?
          <select id="referrer" {...register("found-through")}>
            <option value="google">Google</option>
            <option value="friend">Vriend</option>
            <option value="advertisement">Advertentie</option>
            <option value="other">Anders</option>
          </select>
        </label>

        {watchSelectedReferrer === "other" && (
          <input
            placeholder="hoe heb je ons gevonden?"
            type="text"
            {...register("found-through-anders")}
          />
        )}
      </fieldset>

      <fieldset>
        <legend>Jouw review</legend>
        <label htmlFor="comments">
          Opmerkingen:
          <textarea id="comments" {...register("comments")}></textarea>
        </label>
        <label htmlFor="newsletter">
          <input type="checkbox" id="newsletter" {...register("newsletter")} />
          Ik schrijf me in voor de nieuwsbrief
        </label>
        <button type="submit">Versturen</button>
      </fieldset>
    </form>
  );
}

export default App;
