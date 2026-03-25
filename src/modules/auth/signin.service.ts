import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { compareSync } from 'bcrypt';
import { Model } from 'mongoose';
import { User } from 'src/core/schemas/cat.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class SigninService {
constructor(@InjectModel(User.name) private userModel:Model<User> ,private jwtService:JwtService) {}
    signin= async(user:any)=>{
const isUser= await this.userModel.findOne({email:user.email});
  if (!isUser) {
      throw new HttpException(
        'User not found with this email',
        HttpStatus.NOT_FOUND,
      );
    }

    const isPasswordValid = compareSync(user.password, isUser.password);

    if (!isPasswordValid) {
      throw new HttpException(
        'Invalid password',
        HttpStatus.UNAUTHORIZED,
      );
    }
const token = this.jwtService.sign({name:isUser.name,userId:isUser._id},{secret:"abdo"})
return {message:"Signin successful",token};
    }
}
    