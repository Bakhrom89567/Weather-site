import { useState } from "react";
import './SearchBar.css';


const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (city.trim()) {
            onSearch(city);
            setCity('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <span className="search-icon">🔍</span>

            <input
                type="text"
                className="search-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Type City"
                required
            />
        </form>
    );
};

export default SearchBar;