import { Component , Inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.scss']
})
export class GetConfirmationComponent {

   getMsg !: string;

  constructor( @Inject(MAT_DIALOG_DATA) msg : string ,
  private _matDialogRef : MatDialogRef<GetConfirmationComponent> ) { 
    this.getMsg = msg;
  }

  ngOnInit(): void {


  }

  onClose(flag : boolean){
    this._matDialogRef.close(flag)
  }

}

