import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as  bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { User } from 'src/core/schemas/cat.schema';

@Injectable()
export class SignupService {
constructor(@InjectModel(User.name) private userModel:Model<User> ) {}
   signup= async (user:any)=>{
    const isUserExist= await this.userModel.findOne({email:user.email});
    if(isUserExist)throw new HttpException ("User already exist with this email",HttpStatus.CONFLICT);
const hash= await bcrypt.hash(user.password,8);
console.log(hash);
    await this.userModel.create(user);
    return {message:"Signup successful"};
   }
}
