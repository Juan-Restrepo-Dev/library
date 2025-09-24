export interface IUser {
    name: string;
    role: string;
  }
export interface IUserBodyRequest extends IUser{
  body:IUser
  
}
