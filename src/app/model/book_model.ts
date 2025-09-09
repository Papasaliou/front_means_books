export interface Book{
    _id:string;
    title:string;
    author:string;
    price:number
    publishingDate:Date;
    available:boolean;
    quantity:number;
    imageUrl?:string;
    description?:string
    __v:number;

}

export interface BookPage{
    docs:Array<Book>;
    totalDocs:number;
    limit:number;
    totalPages:number;
    page:number;
    pagingCounter:number;
    hasPrevPage:boolean;
    hasNextPage:boolean;
    prevPage:number;
    nextPage:number;
}