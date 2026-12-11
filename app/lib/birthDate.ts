/** Today's date in Sweden as YYYY-MM-DD, the same format Sanity stores dates in. */
function today() {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Stockholm',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(new Date())
}

/** Age in whole years. Both dates are YYYY-MM-DD. */
export function getAge(birthDate: string, onDate = today()) {
    const [birthYear, birthMonth, birthDay] = birthDate.split('-').map(Number)
    const [year, month, day] = onDate.split('-').map(Number)
    const hadBirthday = month > birthMonth || (month === birthMonth && day >= birthDay)
    return year - birthYear - (hadBirthday ? 0 : 1)
}

/** 1997-11-24 → November 24, 1997 */
export function formatBirthDate(birthDate: string) {
    return new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'}).format(
        new Date(birthDate)
    )
}
