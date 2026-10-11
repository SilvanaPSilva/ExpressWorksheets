## Edit the car controller 

so that the deleteCar method actually deletes the car

```JavaScript
deleteCar = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const deletedCar = await carService.deleteCar(id);
      if (!deletedCar) {
        res.status(404).json({ message: 'Car not found' });
        return;
      }
      res.status(200).json({
        message: 'Car deleted successfully',
        data: deletedCar
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting car', error });
    }
  };
```
