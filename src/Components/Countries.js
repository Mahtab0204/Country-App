import React from 'react';
import Country from './Country';
import style from './Countries.module.css';

const Countries = (props) => {
  return (
    <section className={style.countries}>

      {props.countries.map((country) => (
        <Country key={country.cca3} country={country}
        onRemoveCountry={props.onRemoveCountry} />
      ))}

    </section>
  );
};

export default Countries;