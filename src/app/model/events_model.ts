export interface Causerie {
     id: number,
     titre: string,
     theme: string,
     date: Date,
     duree: number,
     enseignant: string,
     lieu?: string,
     description?: string,
     contenu?: string,
     supports?: string[],
     feedbacks?: string[]
}

