const name = document.getElementById('name')
const mname = document.getElementById('mname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const password = document.getElementById('password')
const form = document.getElementById('form')
const fathername = document.getElementById('fathername')
const mothername = document.getElementById('mothername')
const age = document.getElementById('age')
const phonenumber = document.getElementById('phonenumber')
const birthdate = document.getElementById('birthdate')
const address1 = document.getElementById('address1')
const address2 = document.getElementById('address2')
const address3 = document.getElementById('address3')
const address4 = document.getElementById('address4')
const address5 = document.getElementById('address5')
const category = document.getElementById('category')
const religion = document.getElementById('religion')
const pincode = document.getElementById('pincode')
const statename = document.getElementById('statename')
const board = document.getElementById('board')
const year = document.getElementById('year')
const regnumber = document.getElementById('regnumber')
const percentage = document.getElementById('percentage')
const doc = document.getElementById('doc')
const companyname = document.getElementById('companyname')
const month = document.getElementById('month')
const duration = document.getElementById('duration')
const role = document.getElementById('role')
const rar = document.getElementById('rar')
const errorElement = document.getElementById('error')


form.addEventListener('submit', (e) =>{
    let messages = []
    if (name.value === '' || name.value === null) {
        messages.push('Name is required')
    }

    if (mname.value === '' || mname.value === null) {
        messages.push('Middle Name is required')
    }

    if (lname.value === '' || lname.value === null) {
        messages.push('Last Name is required')
    }

     if (fathername.value === '' || fathername.value === null) {
        messages.push('Fathers Name is required')
    }

    if (mothername.value === '' || mothername.value === null) {
        messages.push('Mothers Name is required')
    }

    if (password.value.length <= 6){
        messages.push ('Password must be longer than 6 characters')
    }

    if (password.value.length >= 20){
        messages.push ('Password must be less than 20 characters')
    }

     if (age.value >= 21){
        messages.push ('Eligible age is above 21')
    }

     if (age.value <= 44){
        messages.push ('Eligible age should below 44')
    }

     if (phonenumber.value.length !== 10){
        messages.push ('Phone Number should be of 10 digits')
    }

    if (birthdate.value === '' || birthdate.value === null) {
        messages.push('Date of Birth is required')
    }

    if (address1.value === '' || address1.value === null) {
        messages.push('Full Address is required')
    }

    if (address2.value === '' || address2.value === null) {
        messages.push('Full Address is required')
    }

    if (address3.value === '' || address3.value === null) {
        messages.push('Full Address is required')
    }

    if (address4.value === '' || address4.value === null) {
        messages.push('Full Address is required')
    }

    if (address5.value === '' || address5.value === null) {
        messages.push('Full Address is required')
    }

    if (category.value === 'Select' ) {
        messages.push('Choose your category')
    }

    if (religion.value === 'Select' ) {
        messages.push('Choose your religion')
    }

    if (pincode.value === '' || pincode.value === null) {
        messages.push('Pincode is required')
    }

     if (statename.value === '' || statename.value === null) {
        messages.push('State Name is required')
    }

    if (board.value === '' || board.value === null) {
        messages.push('Board is required')
    }

    if (year.value === '' || year.value === null) {
        messages.push('Year is required')
    }

    if (regnumber.value === '' || regnumber.value === null) {
        messages.push('Registration Number is required')
    }

    if (percentage.value === '' || percentage.value === null) {
        messages.push('Percentage is required')
    }

    if (doc.value === '' || doc.value === null) {
        messages.push('Document is required')
    }

    if (companyname.value === '' || companyname.value === null) {
        messages.push('Company Name is required')
    }

    if (month.value === '' || month.value === null) {
        messages.push('Month is required')
    }

    if (duration.value === '' || duration.value === null) {
        messages.push('Working duration is required')
    }

    if (role.value === '' || role.value === null) {
        messages.push('Designation is Compulsory')
    }

    if (rar.value === '' || rar.value === null) {
        messages.push('Roles and Responsibilities needs to be mentioned')
    }

    if (messages.length > 0){
         e.preventDefault()
         errorElement.innerText = messages.join(', ')
    }
   
})