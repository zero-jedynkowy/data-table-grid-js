let config = 
{
    mark: true,
    header:
    [
        {name: "Rose", sort: [false, (a) => {}], filter: [false, (a) => {}]},
        {name: "Tulip", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Daisy", sort: [true, (a) => {}], filter: [false, (a) => {}]},
        {name: "Sunflower", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Orchid", sort: [false, (a) => {}], filter: [true, (a) => {}]},
        {name: "Lily", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Carnation", sort: [false, (a) => {}], filter: [false, (a) => {}]},
        {name: "Daffodil", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Violet", sort: [false, (a) => {}], filter: [false, (a) => {}]},
        {name: "Peony", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Lavender", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Iris", sort: [false, (a) => {}], filter: [false, (a) => {}]},
        {name: "Hydrangea", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Jasmine", sort: [false, (a) => {}], filter: [true, (a) => {}]},
        {name: "Magnolia", sort: [true, (a) => {}], filter: [false, (a) => {}]},
        {name: "Pansy", sort: [false, (a) => {}], filter: [false, (a) => {}]},
        {name: "Snapdragon", sort: [true, (a) => {}], filter: [true, (a) => {}]},
        {name: "Zinnia", sort: [false, (a) => {}], filter: [true, (a) => {}]},
        {name: "Petunia", sort: [true, (a) => {}], filter: [false, (a) => {}]}
    ]
}




const my_table = new Data_Table_Grid('#my_table', config)