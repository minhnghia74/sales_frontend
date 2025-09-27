import React from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import InventoryIcon from '@mui/icons-material/Inventory';
import StoreIcon from '@mui/icons-material/Store';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const functions = [
    {
        title: 'Bán Hàng',
        icon: <ShoppingCartIcon fontSize="large" color="primary" />,
    },
    {
        title: 'Thu Tiền',
        icon: <AttachMoneyIcon fontSize="large" color="success" />,
    },
    {
        title: 'Thu Chi',
        icon: <AccountBalanceWalletIcon fontSize="large" color="secondary" />,
    },
    {
        title: 'Sản phẩm',
        icon: <StoreIcon fontSize="large" color="action" />,
    },
    {
        title: 'Tồn kho',
        icon: <InventoryIcon fontSize="large" color="warning" />,
    },
    {
        title: 'Thêm tính năng',
        icon: <AddCircleOutlineIcon fontSize="large" color="info" />,
    },
];

const Functions: React.FC = () => (
    <Box sx={{ flexGrow: 1, p: 2 }}>
        <Grid container spacing={2}>
            {functions.map((func, idx) => (
                <Grid item xs={12} sm={4} key={idx}>
                    <Card>
                        <CardActionArea>
                            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
                                {func.icon}
                                <Typography variant="subtitle1" sx={{ mt: 2 }}>
                                    {func.title}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                </Grid>
            ))}
        </Grid>
    </Box>
);

export default Functions;