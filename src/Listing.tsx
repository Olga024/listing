import React from 'react';
import { Box, Typography, Link } from '@mui/material';

interface ListingItem {
  listing_id: number;
  url: string | null;
  MainImage: { url_570xN: string };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

interface ListingProps {
  items: ListingItem[] | null | undefined; // Разрешаем значения null и undefined
}

const Listing: React.FunctionComponent<ListingProps> = ({ items }) => {
  if (!items || items.length === 0) {
    return <Typography variant="h6">No items available.</Typography>; // Сообщаем пользователю, что товаров нет
  }

  return (
    <Box className="item-list">
      {items.map((item) => (
        <Box key={item.listing_id} className="item">
          <Box className="item-image">
            {item.url && (
              <Link href={item.url} target="_blank" rel="noopener noreferrer">
                <img src={item.MainImage.url_570xN} alt={item.title} />
              </Link>
            )}
          </Box>
          <Box className="item-details">
            <Typography variant="body1" className="item-title">
              {item.title.length > 50 ? `${item.title.substring(0, 50)}...` : item.title}
            </Typography>
            <Typography variant="body2" className="item-price">
              {item.currency_code === 'USD' ? `$${item.price}` :
               item.currency_code === 'EUR' ? `€${item.price}` :
               `${item.price} ${item.currency_code}`}
            </Typography>
            <Typography variant="body2" className={`item-quantity level-${getQuantityLevel(item.quantity)}`}>
              {item.quantity} left
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

const getQuantityLevel = (quantity: number): string => {
  if (quantity < 10) return 'low';
  if (quantity < 20) return 'medium';
  return 'high';
};

export default Listing;