class Data_Table_Grid
{
    constructor(id, config)
    {
        this.ui = {}
        this.ui.main = document.querySelector(id)
        this.config = config;
        this.__init_headers()
    }

    __init_headers()
    {
        //creating main div for header
        this.ui.header = document.createElement('div')
        this.ui.header.classList.add('data-table-grid-header')
        this.ui.main.appendChild(this.ui.header)

        //filling the header
        this.ui.header_columns = []

        if('mark' in this.config)
        {
            if(this.config.mark)
            {
                let mark_column_ui = document.createElement('div')
                mark_column_ui.classList.add('data-table-grid-header-mark-column')
                this.ui.header.appendChild(mark_column_ui)
            }
        }

        for(let header of this.config.header)
        {
            let header_column_ui = document.createElement('div')
            header_column_ui.classList.add('data-table-grid-header-column')

            let header_column_content_ui = document.createElement('div')
            header_column_content_ui.classList.add('data-table-grid-header-column-content')
            header_column_content_ui.textContent = header.name
            header_column_ui.appendChild(header_column_content_ui)

            if('sort' in header)
            {
                if(header.sort)
                {
                    let sort_column_ui = document.createElement('div')
                    sort_column_ui.classList.add('data-table-grid-header-column-sort-btn')
                    header_column_ui.appendChild(sort_column_ui)
                }
            }
            if('filter' in header)
            {
                if(header.filter[0])
                {
                    let filter_column_ui = document.createElement('div')
                    filter_column_ui.classList.add('data-table-grid-header-column-filter-btn')
                    header_column_ui.appendChild(filter_column_ui)
                }
            }
            let header_column_resize_handle = document.createElement('div')
            header_column_resize_handle.classList.add('data-table-grid-header-column-resize-handle')
            header_column_ui.appendChild(header_column_resize_handle)
            this.ui.header.appendChild(header_column_ui)
        }
    }
}