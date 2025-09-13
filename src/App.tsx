import React from 'react';
import Listing from './Listing';
import data from './data.json';

interface ListingItem {
  listing_id: number;
  url: string | null;
  MainImage: { url_570xN: string };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

const App: React.FunctionComponent = () => {
  const items: ListingItem[] = data as ListingItem[];

  return (
    <div className="App">
      <Listing items={items} />
    </div>
  );
};

export default App;