import classes from "./loading.module.css";
export default function MealLoadingPage() {
  return (
    <p className={classes.loading}>
      Please wait while we fetch the latest meals for you.
    </p>
  );
}
