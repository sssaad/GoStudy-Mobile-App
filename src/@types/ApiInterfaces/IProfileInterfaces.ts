import {Icommon} from './IAuthentication';

export interface ILanguagesResposne extends Icommon {
  data: ILanguage[];
}
export interface ILanguage {
  id: string;
  language: string;
}

export interface INationalitiesResposne extends Icommon {
  data: INationnality[];
}
export interface INationnality {
  id: string;
  nationality: string;
}

export interface ILevelsResposne extends Icommon {
  data: ILevel[];
}
export interface ILevel {
  id: string;
  level: string;
}

export interface IDegreeType {
  id: string;
  title: string;
}

export interface IUpdateRecordReposne extends Icommon {
  data: {id: number};
}

// certifications inetrfaces
export interface ICertification {
  id: string;
  title: string;
}
