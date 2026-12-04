app.get('/api/lokatie_kaart', (req, res) => {
    res.sendFile('./lokatie_kaart.geojson');
});