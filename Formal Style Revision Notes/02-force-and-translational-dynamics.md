# Unit 2 · Force & Translational Dynamics

## Systems & Center of Mass

### Describing Systems


- In physics, a **system** is a collection of objects that are analyzed together
- Connecting objects in this way makes it possible to understand, model, or predict the behaviors of those objects
- Any objects that are not part of the system are considered as the **surroundings**

> **Figure:** A boundary surrounds three masses, m₁, m₂, and m₃. The enclosed region is the system and the region outside is its surroundings.

> **Caption:** ***In this scenario, the system is made up of three particles which interact with each other, and the surroundings are everything outside of this***

##### Single object systems

- Many problems in physics can be simplified by modeling systems as **single objects**
- This applies to systems where the properties or interactions of the individual objects in the system are not important in modeling the behavior of the macroscopic system
- When a system is treated as a single object:
  - its **internal structure** can be ignored
  - its **properties** can be determined by the properties of the individual objects in that system, e.g. the mass of the system
  - the **forces** on the system can be considered to act at the system's center of mass
  - every point on the system can be assumed to move in the **same direction**

For example, when determining the acceleration of a car using Newton’s second law ($\vec F_{\mathrm{net}}=m\vec a$):

The net force $\vec F_{\mathrm{net}}$ exerted on the car causes the system to accelerate.

accelerate as if it were a **single object** of total mass *m*

  - The **internal structure** of the car (its engine, wheels, etc.) is not relevant to the situation, so it can be ignored
  - The net force can be assumed to act at the car's **center of mass**

##### Example of a single object system

> **Figure:** Diagram of a car with forces F and Ff, showing acceleration a. Below is a simplified model representing the car's mass m and net force Fnet.

> **Caption:** ***A car can be considered as a single object system with a net external force acting on it, as every point on the system moves in the same way***

##### Open and closed systems

- A system can be classified as either:
  - an **open** system
  - or, a **closed** or **isolated** system
- Defining a system as open or closed depends on whether:
  - a **net external force acts** on the system
  - there is an **exchange of energy** or mass between the system and the surroundings

> **Figure:** Diagram comparing open and closed systems. Open system exchanges energy with surroundings, closed system does not. Both show internal energy exchanges.

> **Caption:** ***Open and closed systems can be distinguished by energy or matter exchanges with the surroundings, and the presence of a net external force***

##### Open systems

- In an **open system**, interactions between the system and the surroundings may result in the transfer of energy or mass
- Open systems are characterized by:
  - a **net external force** acting on the system, meaning the total momentum of the system is **not constant**
  - an **exchange of energy**, such as work or heating, between the system and the surroundings, meaning the total energy of the system is **not constant**
- An **example of an open system** is a mass moving on a rough surface
  - If the surface is **rough**, then **friction** acts as an **external force** on the single object system (i.e. the surface is not included in the system)
  - When work is done by friction, energy is **dissipated** to the **surroundings** as heat
  - Both the total mechanical energy and momentum of the mass **decrease**, therefore, these quantities are **not constant**

##### Example of an open system

> **Figure:** Diagram shows a block moving along surfaces with "No Friction," "Friction," and back to "No Friction." It illustrates kinetic energy lost as heat due to friction.

> **Caption:** ***When an object moves along a rough surface, the work done by friction causes a reduction in kinetic energy which reduces the total mechanical energy of the single object system***

##### Closed systems

- In a **closed system**, no energy or mass is transferred between the system and the surroundings
- Closed systems are characterized by:
  - **no** net external force acting on the system, meaning the total momentum of the system is **constant**
  - **no** exchange of energy, such as work or heating, between the system and the surroundings, and no energy dissipated within the system, meaning the total mechanical energy of the system is **constant**
- An **example of a closed system** is a mass being projected up a smooth incline by a compressed spring
  - The wall and the incline are fixed to the Earth, so they are treated as part of the mass- spring-Earth system, and **no** external forces act on it
  - If the surface is **smooth**, no energy is dissipated
  - When work is done to compress the spring, energy is transferred to kinetic energy and gravitational potential energy within the system, and no energy is dissipated to the surroundings
  - The total mechanical energy of the mass-spring-Earth system remains **constant**
  - The momentum of the **mass** is **not** constant: it increases as the spring pushes the mass, then decreases as the mass travels up the incline

##### Example of a closed system

> **Figure:** A compressed spring releases a ball. The two diagrams show the transfer of elastic potential energy to kinetic energy.

> **Caption:** ***When an object moves on a frictionless surface, the total mechanical energy in the object-spring-Earth system stays constant***

##### Internal structure of a system

- When the internal structure of a system is significant, the system **cannot** be modeled as a single object
- This applies to systems containing individual objects which may behave differently from each other as well as from the system as a whole
- Some examples of this are:
  - **object-Earth systems**
  - **multiple object systems**
  - **object-string systems**
  - **object-spring systems**
- The selection of individual objects in a system can significantly affect the analysis of that system
- As variables outside a system change, the system's substructure may change
  - For example, two blocks stacked on a table and pushed by a small horizontal force move together, so they can be modeled as a single object
  - If the force on the bottom block is increased enough, static friction can no longer hold the top block in place, so the blocks slide relative to each other and must be modeled as two separate objects

##### Object-Earth systems

- If the system consists of an **object** and the **Earth**, then any force other than the **gravitational force** acting on it is considered an external force
- For example, consider a ball falling toward the Earth's surface
  - In the **ball-only system**: the gravitational force from the Earth exerts a net external force on the ball, causing it to accelerate
  - In the **ball-Earth system**: the forces exerted by the Earth on the ball, and by the ball on the Earth, are equal in magnitude and opposite in direction, so their effects cancel. These forces are internal to the system, so no net external force acts on the system, hence it does not accelerate
- The choice of system also changes how the energy is described
  - In the **ball-only system**, the Earth is outside the system, so the gravitational force does **work** on the ball and the system has no gravitational potential energy
  - In the **ball-Earth system**, the gravitational force is internal, so the system has **gravitational potential energy**, $\bigcup_{g}$, which decreases as the ball falls, and no external

work is done

##### Example of an object-Earth system

> **Figure:** Two diagrams illustrating force on ball by Earth. Left: “ball-only system” shows net external force causing acceleration. Right: “ball-Earth system” with no acceleration.

> **Caption:** ***Individual objects within a chosen system, such as a ball falling toward the Earth, may behave differently from each other as well as from the system as a whole***

##### Multiple object systems

- If the system consists of **multiple objects**, then any force other than the **internal forces** between the objects is considered an external force
- For example, consider a collision between two objects
  - In the **two-object system**: when the two objects collide, the force they exert on one another is internal to the system, so the total momentum of the system remains constant
  - In the **single object system**: the force exerted by one ball on the other acts as a net external force, causing its momentum to change

##### Example of a multiple object system

> **Figure:** Diagram showing a two-object system with no net external force, illustrating momentum conservation before, during, and after collision, with labeled explanations.

> **Caption:** ***The momentum of a single object can change, but the total momentum of the closed system does not change***

##### Systems involving strings and springs

- If the system consists of an object attached to a **string** (or rope), then any force other than **tension** in the string is considered an external force
- For example, consider a tug-of-war between two people on a cart
  - In the **person-rope-person-cart system**: the tension in the rope due to the people pulling on it is internal to the system. There is no net external force exerted on the cart, so it does not accelerate
  - In the **person-cart system**: if one person moves off the cart and becomes part of the surroundings, the tension becomes a net external force on the system, which causes it to accelerate

##### Example of a multi-object-string system

> **Figure:** Two stick figures pulling a rope on a cart. Left: no acceleration, tension internal. Right: cart accelerates, tension external.

> **Caption:** ***A change to the internal structure of a system can affect the motion of that system. For example, when two people play tug-of-war on a cart, the tension is an internal force, but when one person 'steps out' of the system, the tension becomes a net external force***

- If the system consists of an object attached to a **spring**, then any force other than the **spring force** is considered an external force
- For example, consider a mass-spring system (see the following worked example)

##### Worked Example

A vertical spring attached to a block of mass *M* is stretched and then released, as shown in the diagram.

> **Figure:** Diagram of a mass M attached to a spring, illustrating equilibrium position. Another hand-held mass M stretches the spring below the equilibrium position on the right.

While the block moves upward toward its equilibrium position, indicate whether the following systems are open or closed, and justify your answer.

**(A)** The block system

**(B)** The block-spring system

**(C)** The block-Earth system

**(D)** The block-spring-Earth system

**Answer:**

**Step 1: Analyze the scenario**

- When the block is released, a **spring force** acts **upward** and a **gravitational force** acts **downward**

As the block moves upward toward its equilibrium position, it is **accelerating** due to an **upward net force** acting on it **(A)**

**Step 1: Identify the internal and external forces acting on the block system**

- For the block system:
  - **both** the spring force and gravitational force are **external** forces

> **Figure:** Diagram of a spring-block system illustrating forces. A spring exerts an upward spring force, while gravity exerts a downward gravitational force on the block.

**Step 2: Indicate whether the block system is open or closed**

  - There is a net external force acting upward on the block system

Therefore, it is an **open** system **(B)**

**Step 1: Identify the internal and external forces acting on the block-spring system**

  - For the block-spring system:
    - the spring force is an **internal** force
    - the gravitational force is an **external** force
    - the force exerted by the support on the top of the spring is an **external** force

> **Figure:** Diagram of a block-spring system with labeled arrows showing spring force upward and gravitational force downward, with Earth depicted below.

**Step 2: Indicate whether the block-spring system is open or closed**

  - The force exerted by the support is equal to the spring force on the block, which is **greater** than the gravitational force while the block is below its equilibrium position
  - There is a net external force acting **upward** on the block-spring system

Therefore, it is an **open** system **(C)**

**Step 1: Identify the internal and external forces acting on the block-Earth system**

  - For the block-Earth system:
    - the spring force is an **external** force
    - the gravitational force is an **internal** force

> **Figure:** A suspended block experiences an upward force from the spring and a downward gravitational force.

**Step 2: Indicate whether the block-Earth system is open or closed**

  - There is a net external force acting upward on the block-Earth system

Therefore, it is an **open** system **(D)**

**Step 1: Identify the internal and external forces acting on the block-spring-Earth system**

  - For the block-spring-Earth system:
    - **both** the spring force and gravitational force are **internal** forces

> **Figure:** Diagram of a block-spring system showing a block hanging from a spring above the Earth. Arrows indicate forces: spring force upward and gravitational force downward.

**Step 2: Indicate whether the block-spring-Earth system is open or closed**

  - The only external force is exerted by the support on the spring
- The support does not move, so it does no work on the system, and no energy is dissipated
- The total mechanical energy of the block-spring-Earth system remains constant, so, for energy, it is a **closed** system

##### Examiner Tips and Tricks

When analyzing a problem, you will often need to define the system by selecting the objects that make up the internal structure, and excluding the objects that do not. The choice of system can make a problem much simpler or much more complex.

When identifying a system, always sketch a diagram (unless a diagram is already provided) and draw a circle around the system to signify the boundary between the system and the surroundings. By doing this, you can then identify whether any net external forces are acting and if any changes in total mechanical energy occur.

Often on the AP Physics 1 Exam, the system is defined in the question. Check which objects it includes before you decide which forces are internal and which are external.

---

### Center of Mass


- The **center of mass** of a system is the point where all of the system’s mass can be thought to be concentrated
- When a system consists of a **single object**:
  - it can be modeled as a point particle that is located at the system's center of mass
  - all interactions can be considered to act at the system's center of mass

> **Figure:** Diagram of a broom balanced on a pivot showing the center of mass, with the handle extending left and the bristles on the right.

> **Caption:** ***The center of mass of a single object is the point where all of its mass can be thought to be concentrated. As a result, it is the point at which the weight of the object acts.***

- When a system consists of **multiple objects**:
  - each object can be modeled as a point particle, with an associated mass and position which contributes to the system's center of mass
  - interactions between objects within a system (i.e. **internal forces**) do not influence the motion of a system’s center of mass

##### Examiner Tips and Tricks

Remember, the center of mass is a hypothetical point, so it can lie inside or outside of a body. The center of mass of a nonrigid body can change depending on its shape. For example, a person’s center of mass is lower when leaning forward than when standing upright.

> **Figure:** Diagram showing a person in three poses: standing, reaching up, and bending forward, with a label indicating the center of mass shifts.

##### Locating center of mass

- For systems with symmetrical mass distributions, the center of mass is located on lines of symmetry

> **Figure:** Four shapes with lines indicating the center of mass: triangle, oval, trapezoid, and parallelogram, each labeled "CENTRE OF MASS."

- The location of a system’s center of mass along a given axis can be calculated using the equation:

$$
\vec{x}_{_\mathrm{cm}}=\frac{\sum_{i}m_{i}\vec{x}}{\sum_{i}m_{i}}
$$

- Where:
  - ${\vec{x}}_{\mathrm{con}}$ = position of the system's center of mass, in *m*
  - $m_{\mathrm{i}}$ = mass of each object, in *kg*
  - $\widetilde{X}_{\,\,\,j}$ = position of each object, in *m*

##### Calculating the center of mass of a 1D system

- Consider a system of three objects located along the same line
- The **position** of the system's center of mass can be determined using:

$$
\vec{X}_{\mathrm{cm}}=\frac{{m_{1}}\vec{x}_{1}+{m_{2}}\vec{x}_{2}+{m_{3}}\vec{x}_{3}}{{m_{1}}+{m_{2}}+{m_{3}}}
$$

##### Position of the center of mass on a line

> **Figure:** Diagram showing three masses m1, m2, and m3 on a line with distances x1, x2, x3 from the origin. A triangle marks the center of mass.

> **Caption:** ***The center of mass of a system of particles along the same line will be located somewhere along that line***

##### Calculating the center of mass of a 2D system

- Consider a system of three objects located in the same x-y plane
- The **position** of the system's center of mass can be determined using:

$$
\vec{T}_{\mathrm{cm}}=\frac{\sum_{i}m_{i}^{\rightarrow}{}^{7}i}{\sum_{i}m_{i}}=\frac{m_{1}{}^{7}{}_{1}+m_{2}{}^{\mp}{}_{2}+m_{3}{}^{\mp}{}_{3}}{m_{1}+m_{2}+m_{3}}
$$

- Where:
  - ${\vec{r}}_{\mathrm{con}}$ = position vector of the system's center of mass, in *m*
  - $\hat{\mathbf{T}}_{\hat{\mathbf{I}}}$ = position vector of each particle, in *m*

##### Position of the center of mass on an x-y plane

> **Figure:** Diagram of a system of three particles, m1, m2 and m3. A second copy on x-y axes shows each particle's coordinates and position vector, r1, r2 and r3, and the center of mass marked with a cross at the end of the position vector r_cm

> **Caption:** ***A system of particles in the same x-y plane can be described in terms of the position of the system's center of mass***

- The positions of the separate **x** and **y coordinates** of the system's center of mass can be determined using:

$$
x_{\mathrm{cm}}={\frac{{m_{1}}x_{1}+{m_{2}}x_{2}+{m_{3}}x_{3}}{{m_{1}}+{m_{2}}+{m_{3}}}}
$$

$$
y_{\mathrm{cm}}={\frac{m_{1}y_{1}+m_{2}y_{2}+m_{3}y_{3}}{m_{_1}+m_{2}+m_{3}}}
$$

- Using Pythagoras' theorem, the **magnitude** of the position vector is:

$$
|\stackrel{\sim}{I}_{\mathrm{cm}}|\;=\;\sqrt{X_{\mathrm{cm}}^{2}+\underbrace{y_{\mathrm{cm}}^{2}}}
$$

- Using trigonometry, the **direction** of the position vector can be found from:

$$
\tan\theta={\frac{y_{\mathrm{cm}}}{x_{\mathrm{cm}}}}
$$

##### Examiner Tips and Tricks

In AP Physics 1, you will only be expected to calculate the center of mass for systems of five or fewer particles arranged in a two-dimensional configuration or for highly symmetrical systems.

---

## Forces & Free-Body Diagrams

### Free Body Diagrams


##### Properties of free-body diagrams

- **Free-body diagrams** can be used to:
  - identify which forces act in which plane
  - determine the net force
- Forces are vector quantities that describe the interactions between objects or systems
- The **free-body diagram** of an object or system uses **arrows** to show each of the forces exerted on the object by the environment
  - The **length** of the arrow represents the **magnitude** of the vector
  - The **direction** of the arrow represents the **direction** of the vector
  - The length of the arrows must be **proportional** to their magnitudes
- Each force arrow is **labeled** with either:
  - a description of the type of force acting and the objects interacting with clear cause and effect, e.g. the gravitational pull of the Earth on the ball
  - the name of the force, e.g. weight
  - an appropriate symbol, e.g. $F_g$

##### Examples of forces exerted on objects

> **Figure:** Three objects with forces acting on them: a weight on a spring, a parachutist, and a floating object. Forces include tension, weight, fluid resistance, and buoyancy.

> **Caption:** ***Arrows represent the magnitude and direction of a vector***

- A system is treated as though all of its mass is located at the center of mass
  - The forces exerted on an object or system are represented as vectors originating from their center of mass

##### Free-body diagram of a suspended object

> **Figure:** Two rocks tied with ropes; the left is hanging, and the right illustrates forces with arrows: tension force upward, weight force downward.

> **Caption:** ***A free-body diagram of a suspended object shows the forces of tension and weight***

##### Free-body diagram of object moving on rough surface

> **Figure:** Forces on a block: left image labeled "Applied Force" with an arrow pushing the block right; right image with arrows indicating "Frictional Force," "Normal (Reaction) Force," and "Weight Force."

> **Caption:** ***A free-body diagram of an object moving on a rough surface includes the frictional force acting in the opposite direction to the applied force***

##### Using a coordinate system

- A **coordinate system** simplifies the translation from a free-body diagram to an algebraic representation
- It is useful to choose one **axis** of the coordinate system **parallel** to the **direction** of **acceleration**
- A coordinate system consists of:
  - **two axes perpendicular** to each other
  - a positive direction that is **opposite** to the negative direction

##### A coordinate system applied to an object moving on a rough surface

> **Figure:** Horizontal and vertical coordinate axes mark positive and negative directions. The acceleration vector points in the positive horizontal direction.

> **Caption:** ***A coordinate system helps translate a force diagram into an algebraic representation***

- It is common for the ***x* and *y* axes** to form part of the coordinate system
- Using a coordinate system is a useful way to measure the angles of forces
  - Angles can be measured from either axis
  - This is explained in the study guide Combining vectors

##### A coordinate system applied to an object with a force at an angle

> **Figure:** A vector diagram showing vector A with components Ax and Ay, making an angle theta with the x-axis. Text indicates the angle is measured from the x-axis.

> **Caption:** ***The angle of resultant vector A is measured from the vector Ax parallel to the x-axis.***

##### Inclined planes

- In a free-body diagram of an object on an inclined plane, it is useful to set one axis **parallel** to the surface of the incline
  - An inclined plane, or a **slope**, is a flat surface tilted at an angle, *θ*
- The angles of each of the vectors can then be **measured** from the inclined plane **and** the magnitude resolved
  - Instead of thinking of the components of the forces as horizontal and vertical, it is easier to think of them as **parallel** or **perpendicular** to the slope
- The weight, ${F}_{\mathbf{\Lambda}_{g}}$, of the object acts vertically downward
- The **normal** force, $F_{\mathrm{N}}$, always acts perpendicular to the slope, away from its surface
  - Remember the equation for weight

$$
F_{g}=m g
$$

- The weight force, ${F}_{\begin{array}{c}{{F}}\\ {{\mathcal C}}\end{array}}\,$, is a vector and can be split into the following components:
  - $F_{\underline{{{g}}}}{\cos}\theta$ perpendicular to the slope
  - $F_{g}\sin\theta$ parallel to the slope
- If there is no friction, the component of the weight parallel to the slope, $F_{g}\sin\theta$ , causes

the object to accelerate down the slope

$$
\begin{array}{l}{{\qquad\mathrm{fritleo}}}\\ {{{F}_{\mathrm{N}}=F_{_{g}{\cos\theta}}}}\end{array}
$$

##### Forces on inclined planes

> **Figure:** A block on an inclined plane with forces labeled: Fn (normal), mg (gravity), mg cos(theta), and mg sin(theta). Angle theta is shown at the base.

> **Caption:** ***The weight vector of an object on an inclined plane can be split into its components parallel and perpendicular to the slope***

##### Worked Example

Draw free-body diagrams for the following scenarios:

**(A)** A box being pulled up a slope by a mass on a pulley (resolving the weight into parallel and perpendicular directions)

**(B)** A man fishing in a stationary boat

**(C)** A car accelerating along a road

**Answer:**

**(A)**

> **Figure:** Diagram showing forces on a mass on an inclined plane with tension, normal force, and weight components. Free-body diagram and force components (parallel, perpendicular) included.

  - The free-body diagram shows the forces only: the tension, the normal force and the weight, each drawn as a straight arrow starting on the dot

The weight is then resolved into components parallel and perpendicular to the slope in separate diagrams, not on the free-body diagram itself **(B)**

> **Figure:** A person fishing from a boat, with the weight, labeled W, acting downward and the buoyant force, labeled upthrust (U), acting upward. A free-body diagram shows the same vectors separately.

As the boat is not moving in the vertical plane, the length of both arrows must be the same, showing forces of equal magnitude **(C)**

> **Figure:** A car accelerating to the right with four forces on it: the normal force up and the weight down, equal in length; the friction force exerted by the road forward, longer than the air resistance backward. A free-body diagram shows the same four forces.

- The engine is part of the car, so it cannot push the car forward on its own
  - The driven wheels push backward on the road, and the road pushes the car forward with a friction force
- As the car is accelerating, the size of the forward friction force exerted by the road must be **larger** than the size of the air resistance
- As in part (B), the upward and downward forces must be of **equal magnitude**

##### Examiner Tips and Tricks

Make sure you:

- consider all forces involved in a situation
- draw each force as a separate straight arrow, starting on the dot and pointing in the direction of the force
- draw forces in the same direction side by side, not overlapping
- draw forces only, not force components, on a free-body diagram
- draw force vectors to the correct size and to scale

---

### Forces as Interactions


- A force exerted on an object or system is always due to the **interaction** of that object with another object or system
  - A force is a **push** or **pull**
- Forces can affect an object's:
  - **speed**
  - **direction**
  - **shape**
  - **size**

##### Effects of forces on different objects

> **Figure:** Three examples of the effects of forces: the forward friction force from the road on a car's tires changing the car's speed, the Sun's gravitational attraction changing a comet's direction, and forces squashing a spring changing its shape.

> **Caption:** ***A friction force from the road can cause a car to speed up, a gravitational force can cause a comet to change direction, compression forces can cause a spring to change shape***

- The effects of forces on an object often depend on the **type of force** acting
  - The **friction** force exerted by the road on a car's tires can make the car **speed up** (when the engine turns the wheels) or **slow down** (when the brakes are applied)
  - The **gravitational pull** of the Sun on a comet causes the comet to change direction
  - When two opposing forces **push** on each end of a spring, the spring **changes shape** (it compresses)
- Forces can be described as **contact** or **noncontact**

##### Examiner Tips and Tricks

There are three types of noncontact force:

- **Electrostatic** force between two objects with a **charge**
- **Magnetic** force between objects with **magnetic poles**

**Gravitational** force between objects with **mass** In AP Physics 1, the only noncontact force you need to analyze is the gravitational force. Electric forces appear only as the cause of contact forces, such as the normal force.

##### Contact forces

- **Contact forces** describe the interaction of an object or system **touching** another object or system
- They are **macroscopic effects** of **interatomic electric forces**
  - A **macroscopic effect** is an effect that can be **observed** with the naked eye

##### Interatomic electric forces

- **Electric** or **electrostatic forces** occur between **charged particles**
- **Like charges repel** one another, and **opposite charges attract** one another
  - When a negatively charged particle gets close to a positively charged particle the positively charged particle exerts a pull force on the negatively charged particle (**attraction**)
  - When a negatively charged particle gets close to another negatively charged particle, the particles experience a push force from one another (**repulsion**)

##### Electrostatic forces acting on charged particles

> **Figure:** Two pairs of charged particles: two negative charges with arrows pointing away from each other (repulsion), and a positive and a negative charge with arrows pointing toward each other (attraction).

> **Caption:** ***Like charges repel; opposite charges attract***

- Atoms are composed of **positively charged nuclei** and **negatively charged electrons**
- When objects come into contact with each other, their **atoms at the surface** interact through electric forces
- These electric forces can be **repulsive** or **attractive**
  - When two atoms are close, their **electrons will repel** each other causing a strong electrostatic repulsive force
  - At slightly larger distances, attractive forces between atoms arising from temporary or permanent **dipoles** in atoms can also exist

##### Types of contact force

- Examples of **contact forces** include:
  - Normal force
  - Tension
  - Kinetic and static friction
  - Thrust and buoyant force
- **Thrust**
  - Thrust is the force exerted on a vehicle, such as a rocket or a jet, by the gas it pushes out
  - For a car, the forward force is the static friction force exerted by the road on the tires
- **Buoyant force**
  - When an object is fully or partially **submerged** in a **fluid**, the fluid exerts an **upward- acting** push force on the object
  - A boat floats on a lake due to the **buoyant force** exerted by the water on the boat
  - A ball held underwater will shoot upward when released due to the buoyant force exerted by the water pushing it back to the surface

##### Buoyant force acting on a boat

> **Figure:** A person fishing from a small boat on the water with an arrow labeled "UPTHRUST, U" pointing upward, indicating buoyant force.

> **Caption:** ***The water pushes up on the boat; this is the buoyant force***

##### Normal forces

- The normal force is the **perpendicular component** of the force exerted on an object by the **surface** with which it is in **contact**
  - The normal force is always **perpendicular** to the surface
  - Normal forces are **directed away** from the surface
- Normal forces arise from **repulsive forces** created by the repulsion of the **electrons** in atoms
  - The electrons in a book at rest on the surface of a table **repel** the electrons in the table, keeping the book from falling through it

> **Figure:** A book on a table with labeled electrons showing the repulsive force between them, preventing the book from passing through the table surface.

> **Caption:** ***The repulsive forces between the electrons in the book and the electrons in the table create the normal force keeping the book on the table***

- When an object rests on a **horizontal surface**, the surface exerts a push force (normal force) vertically upward on the object
  - The electrons in a football resting on a grass surface repel the electrons in the grass surface, keeping the football from falling through it

> **Figure:** A soccer ball on grass illustrates a normal or reaction force. Text boxes explain the surface exerts a push force on the ball and the reaction force acts at a right angle.

> **Caption:** ***The push force exerted on an object by a surface is called the normal force***

- When an object is traveling on a horizontal or inclined surface, the surface exerts a push force (the normal force) on the object, **perpendicular** to the surface
- When nothing else acts perpendicular to the surface and the object does not accelerate in that direction, the normal force is equal in magnitude to the **component of the weight perpendicular to the surface**, $F_{s}c o s\;\theta,$, where *θ* is the angle of the slope to the horizontal
  - On a horizontal surface, this is the whole weight, ${F}_{\mathbf{\Lambda}_{g}}$
- The normal force is not always equal to the weight, for example:
  - a push or pull at an angle to the surface changes the normal force
  - in an elevator accelerating upward, the normal force on a person is greater than their weight

##### Normal force on an inclined plane

> **Figure:** A motorcycle on an inclined plane at angle θ. The normal force, Fn, acts perpendicular to the slope, away from it; the weight, Fg, acts vertically downward; and the weight component Fg cos θ acts perpendicular to the slope, into it.

> **Caption:** ***The normal force is perpendicular to the inclined plane***

---

### Net Force


- The net force on a system is the **vector sum** of all forces exerted **on** the system
- This net force determines:
  - whether the object or system will experience a **change** in its **direction** of motion
  - whether the object or system will experience a **change** in the **speed** of its motion
- An object or system cannot exert a net force on itself
- Forces can combine to produce:
  - **balanced** forces
  - **unbalanced** forces
- When the configuration of the forces acting on a system is **balanced** then the system is in translational equilibrium and the **net force** exerted on the system is **zero**
- When the configuration of the forces acting on a system is **unbalanced** then the **net force** exerted on the system is **not equal to zero**
  - For example, imagine two people playing a game of tug-of-war, working against each other on opposite sides of the rope
  - If Person A pulls with 80 N to the left and Person B pulls with 100 N to the right, when the vectors of these forces are added together they do not cancel each other out completely
  - Since Person B pulled with more force than Person A, the system will be **unbalanced** and the rope will experience a net force of 20 N to the right

##### Net force not equal to zero

> **Figure:** A man labeled "Person A" and a woman labeled "Person B" are pulling a rope from opposite sides with forces of 80N and 100N, respectively.

> **Caption:** ***A tug-of-war is an example of when forces can become unbalanced***

---

### Translational Equilibrium


- **Translational equilibrium** is a configuration of forces such that the net force exerted on a system is zero

##### Stationary object

- If there is **no net force** acting on an object, then there is **no change** in the **object's motion**
  - Therefore a stationary object remains **stationary**
- Vectors can be added together using a vector sum
- The force vectors acting on a picture modeled as a **hanging object** are:
  - **Tension** is the macroscopic net result of forces that segments of the string exert on each other in response to an external force
  - The **weight**, $F_{g}=m g$, the gravitational force exerted on the object by Earth

##### Translational equilibrium of a stationary hanging object

> **Figure:** A framed picture of a cow hanging from two cords with equal tension (Ft). The weight (Fg) is balanced by the tensions. Includes a free-body diagram.

> **Caption:** ***A stationary hanging object is kept in translational equilibrium by tension in the strings and the weight of the picture***

- When an object is stationary, the **force vectors** acting on the object are **arranged** using the **tip-to-tail** method so that the vector sum is equal to **zero**

##### Force diagram of a stationary hanging object

> **Figure:** Two tension vectors T and a downward weight vector form a closed triangle when placed head to tail.

> **Caption:** ***When a system is in translational equilibrium the force triangle creates a net force of zero.***

##### Moving objects

- If there is **no net force** acting on an object, then there is **no change** in the **object's motion**
  - Therefore, a moving object remains **moving** at a **constant velocity** in the **same direction**
- This means the **force vectors** acting on the object are also **arranged** using the **tip-to- tail** method so they combine to equal **zero**
- The force vectors acting on the object are:
  - The **weight**, $F_{g}=\,m g$, the gravitational force exerted on the object by Earth
  - The **friction** exerted on the object due to the interaction between the object and the surface of the slope
  - The **normal** force is the perpendicular component of the force exerted on an object by the surface with which it is in contact; it is directed away from the surface

##### Translational equilibrium of a moving object at a constant velocity

> **Figure:** A motorcycle on an inclined plane at angle θ, in translational equilibrium. The normal force, FN, acts perpendicular to the slope; the weight, Fg, acts vertically downward; and the friction force, Ff, acts up the slope.

> **Caption:** ***An object moving at a constant velocity on an inclined plane will also be in translational equilibrium.***

- When an object is moving at a constant velocity, the **force vectors** acting on the object are **arranged** using the **tip-to-tail** method so that the vector sum is equal to **zero**

##### Force diagram of a moving object at a constant velocity

> **Figure:** A closed force triangle for an object moving at constant velocity on an incline: the gravitational force Fg points straight down, the normal force FN points up and to the left, and the friction force Ff points up and to the right, so the three forces join tip to tail and the net force is zero.

> **Caption:** ***When a system is in translational equilibrium the force triangle creates a net force of zero.***

##### Derived equation

- A configuration of forces such that the net force exerted on a system is zero

$$
\sum_{i}{\vec{F}}_{i}=0
$$

##### Derivation

**Step 1: Identify the fundamental principle**

- Newton's second law is given by:

$$
\vec{F}_{\mathrm{net}}=m\vec{a}
$$

- Where:
  - ${\vec{F}}_{\mathrm{net}}$ = net force exerted on the system, in *N*
  - *m* = mass of the system, in *kg*
  - $\vec{d}$ = acceleration of the system, in $\mathrm{In}/{\bf{s}}^{2}$

**Step 2: Apply the specific conditions**

- When an object is in translational equilibrium, it is either at rest or moving with a constant velocity
- As there is no change in velocity, acceleration is zero, $\vec{a}\,=\,0$
- The equation for net force becomes:

$$
{\vec{F}}_{\mathrm{net}}=0
$$

- To maintain translational equilibrium, the sum of the forces exerted on the system must equal zero:

$$
\vec{F}_{\mathrm{net}}=\vec{F}_{1}\,+\,\vec{F}_{2}\,+\,\vec{F}_{3}\,+...\,+\,\vec{F}_{n}=0
$$

$$
\sum_{i}{\vec{F}}_{i}=0
$$

##### Worked Example

An object is acted on by three forces: one of magnitude 5 N acting downward, one of magnitude 4 N acting to the right and a third of magnitude *P* acting at an angle to the vertical, as shown in the diagram.

> **Figure:** Three forces act at a point: 5 N downward, 4 N to the right and P N up and to the left at an angle to the vertical.

> **Figure:** Four force triangles, A to D, each made of the 5 N, 4 N and P N forces with arrows in different directions.

Identify the diagram that shows the object is in translational equilibrium.

**Answer:**

The correct answer is D

**Step 1: Identify properties of a force diagram that show an object in translational equilibrium**

- An object in translational equilibrium will have a force triangle that shows the force vectors arranged tip to tail

**Step 2: Identify the correct answer option**

- When following the force vectors in a counterclockwise direction from the top point in the force triangle:
  - Each arrow is pointing in the counterclockwise direction
- Hence this is answer option **D**

---

## Newton's Laws

### Newton's First Law


- **Newton’s first law** of motion states that if the net force exerted on a system is zero, the velocity of that system will remain constant
- A **constant velocity** could also be a velocity of zero i.e. when the system is **stationary**
- If the **net force** acting on an object is **zero**, it is said to be in translational equilibrium

##### A football obeying Newton's first law

> **Figure:** A soccer ball at rest on grass with balanced forces and at constant velocity with arrows pointing in opposite directions, illustrating zero resultant force.

> **Caption:** ***An object with a net force of zero has a constant velocity***

##### Worked Example

A car moves at a constant velocity. The only horizontal forces exerted on the car are a driving force of 6 kN and a frictional force. What is the magnitude of the frictional force ${\mathbf{}}F_{\mathbf{}}$ ?

> **Figure:** A car moving to the right with a driving force of 6 kN to the right and an unknown frictional force to the left.

**A.** –6 N

**B.** –6 kN

**C.** 6 kN

**D.** 12 kN

**Answer:**

The correct answer is C

- Since the car is moving at a constant velocity, there is no net force. This means that the driving force and the frictional force are balanced
- The question asks for the magnitude of the frictional force, therefore, $F_f=6\,\mathrm{kN}$

##### Examiner Tips and Tricks

This law may sound counterintuitive for an object that is moving at constant velocity. How can it be moving if the forces on it are balanced?

This is because a net force causes an **acceleration**. An object moving at constant velocity has no acceleration, so its forces must be balanced, which means the net force is zero. The drag forces are invisible to us, which makes this tricky to see.

##### Inertial reference frame

- An **inertial reference frame** is a **nonaccelerating** reference frame
  - A reference frame is a **coordinate system** in which **an observer** makes **position and time measurements** of physical events
- In an inertial reference frame, an **observer** can verify **Newton’s first law** of motion
  - Newton's first law is also called the **law of inertia**
- **Inertia** is the tendency of an object to:
  - remain in a constant state of motion
  - resist a change in motion
- For example, a moving vehicle traveling at a **constant velocity** provides an inertial reference frame for the passengers inside
  - The passengers and the car are **moving together**

##### Inertia and mass

- Objects with a **greater mass** have a **greater inertia**
  - Objects with a **greater mass** have a **greater tendency to resist** a change in motion
- It is more difficult to change the velocity of a box with a **greater mass** than a box with a **smaller mass**

##### Moving boxes of different masses

> **Figure:** Two illustrations show different forces applied to boxes. The first shows a person applying a small force to move a 5 kg box. The second shows a person applying a large force to move a 50 kg box.

> **Caption:** ***An object with a greater mass needs a greater net force to give it the same acceleration***

##### Worked Example

Explain why it is more difficult to stop a fully loaded dump truck than a small passenger car.

**Answer:**

- A fully loaded dump truck is more difficult to stop than a small passenger car because it has a **greater mass**
- Objects with a **greater mass** have **greater inertia**
- Objects with **greater inertia** have a **greater tendency to resist** the change in motion

> **Figure:** Diagram of a car with a box on the roof. When the car starts moving forward, the box moves backward relative to the car; when the car stops, the box keeps moving forward, showing inertia.

---

### Newton's Second Law


- **Newton’s second law** of motion states that the acceleration of a system’s center of mass has a magnitude proportional to the magnitude of the net force exerted on the system and is in the same direction as that net force
- Newton's second law of motion is defined by the equation:

$$
\vec{a}_{\mathrm{sys}}=\,\frac{\sum\vec{F}}{m_{\mathrm{sys}}}\,=\,\frac{\vec{F}_{\mathrm{net}}}{m_{\mathrm{sys}}}
$$

- Where:
  - ${\vec{a}}_{\mathrm{sys}}$ = acceleration of the system's center of mass, measured in $\mathbf{m/S}^{2}$
  - ${\vec{F}}_{\mathrm{net}}$ = net force exerted on the system, measured in *N*
  - $m_{\operatorname{sys}}$ = mass of the system, measured in *kg*
- Newton's second law states that:
  - **acceleration** is **directly proportional** to the **net external force**
  - **acceleration** is **inversely proportional** to the **mass of the system**
- The **velocity** of a system’s **center of mass** will only change if a **nonzero net external force** is exerted on that system
  - Remember that a system can be modeled as a singular object that is located at the system's center of mass

##### Mass and net external force

> **Figure:** Two people push objects with masses m₁ and m₂. Arrows labeled F and a compare the applied forces and resulting accelerations.

> **Caption:** ***According to Newton's second law, for a constant net force, acceleration is inversely proportional to mass***

- Forces can combine to produce:
  - **balanced** forces when the net external force is zero
  - **unbalanced** forces when the net external force is nonzero

##### Newton's second law in two dimensions

- Motion can be investigated in one or two dimensions, such as along the ground or on a slope
  - In **one dimension**, motion is **just** up and down **or** left and right (on the ground)
  - In **two dimensions**, forces are analyzed along **two perpendicular directions** (parallel and perpendicular to an inclined plane)
- Forces may be **balanced** in one dimension but **unbalanced** in another
  - The system’s velocity will change only in the direction of the **unbalanced** force
- On an inclined plane, one dimension is **parallel** to the plane of the slope and the other dimension is **perpendicular** to the plane of the slope
- An object can have:
  - unbalanced forces acting down the slope causing it to accelerate down the slope
  - balanced forces acting perpendicular to the slope so there is no motion away from or into the inclined plane of the slope

##### Worked Example

A rocket of mass $8\times10^{5}\,{\mathrm{kg}}$ produces an upward thrust of *15 MN* and has a weight of *8 MN*. When in flight, the force due to air resistance is *500 kN*.

What is the acceleration of the rocket?

**A.**$-18.8\operatorname{m/s^{2}}$

**B.**$-{\vartheta}_{*}\mid{\bf m}/{\bf s}^{2}$

**C.**$8.1\ \mathrm{m/s^{2}}$

**D.**$8.8\,\mathrm{m/s^{2}}$

**Answer:**

The correct answer is C

**Step 1: Analyze the scenario**

> **Figure:** A rocket with an upward thrust of 15 MN, and air resistance of 500 kN and weight of 8 MN both acting downward.

- The direction of motion is upward, therefore upward is the positive direction

Air resistance acts downward: $F_{\mathrm{air}}=-500\,\mathrm{kN}=-500\times10^{3}\,\mathrm{N}$; weight acts downward: $F_g=-8\,\mathrm{MN}=-8\times10^{6}\,\mathrm{N}$; thrust acts upward: $F_{\mathrm{thrust}}=15\,\mathrm{MN}=15\times10^{6}\,\mathrm{N}$.

**Step 2: Calculate the net external force**

$$
\vec{F}_{\mathrm{net}}=(15\times10^{6})\,+\,(-8\times10^{6})\,+\,(-500\times10^{3})
$$

$$
{\vec{F}}_{\mathrm{net}}=6.5\times10^{6}\,\mathrm{N}=\,6.5\,\mathrm{MN}
$$

- The positive value indicates that the net force acts in the direction of motion, i.e. upward

**Step 3: State the equation for Newton's second law**

$$
\vec{a}_{\mathrm{sys}}=\frac{\vec{F}_{\mathrm{net}}}{m_{\mathrm{sys}}}
$$

**Step 4: Calculate the acceleration and state the direction**

$$
\vec{a}\,=\,\frac{6.5\times10^{6}}{8\times10^{5}}
$$

$\vec{a}\;=\;8.1\;\mathrm{m/s^{2}}$ upward

- The answer is therefore **C**

##### Worked Example

A car windshield makes an angle of *30*° to the horizontal. The weight of a water drop accelerating down the windshield is $8.0\times10^{-5}\ \mathrm{N}$. The normal force on the water drop is ${F}_{\scriptscriptstyle N}$.

> **Figure:** A water drop on a windshield inclined at 30° to the horizontal, with its weight of 8.0 × 10 to the power of −5 N acting vertically downward, the normal force Fn perpendicular to the windshield and the direction of acceleration down the slope.

Which of the following shows the correct magnitude of the acceleration of the water drop, assuming that the friction between the windshield and the drop is negligible?

**A.**$0.05\;\mathrm{m/s^{2}}$

**B.**$0.8\ m/{\bf s}^{2}$

**C.**$1~{\mathrm{m}}/{\mathrm{s}}^{2}$

**D.**$4.9\ m/{\bf s}^{2}$

**Answer:**

The correct answer is D

**Step 1: Analyze the scenario**

  - The water drop is **accelerating downward**, **parallel** to the line of the slope
    - So there is a **net external force** acting down parallel to the line of the slope
  - The water drop has **no motion perpendicular** to the line of the slope
    - So there is a **zero net external force** perpendicular to the line of the slope
  - Therefore, only the motion of the water drop parallel to the line of the slope should be considered

**Step 2: Draw a diagram to show the component acting parallel to the inclined plane**

  - The water drop moves down the windshield as a result of its weight component parallel to the slope of the windshield
  - Draw a diagram to show the correct component

> **Figure:** Forces on a water drop on a windshield inclined at 30°: the weight, Fg = 8.0 × 10 to the power of −5 N, acting vertically downward, its components Fg cos 30° perpendicular to the windshield and Fg sin 30° parallel to it, and the normal force, Fn, perpendicular to the windshield.

  - This diagram is a sketch for resolving the weight, not a free-body diagram
    - On the AP exam, a free-body diagram shows only the forces, here the weight and the normal force, never their components

**Step 3: Determine the net external force of the water drop moving down the windshield**

$$
\vec{F}_{\mathrm{net}}=\vec{F}_{g}\sin30^{\circ}
$$

$$
\vec{F}_{\mathrm{net}}=(8.0\times10^{-5})\sin30^{\circ}
$$

$$
\vec{F}_{\mathrm{net}}=4.0\times10^{-5}\,\mathrm{N}
$$

**Step 4: Determine the mass of the water drop**

$$
F_g=mg
$$

$$
m=\frac{F_g}{g}
$$

  - Calculate the mass of the water drop:

$$
m=\ \frac{8.0\times10^{-5}}{9.8}
$$

$$
m=8.2\times10^{-6}\,\mathrm{kg}
$$

**Step 5: Calculate the acceleration of the water drop moving down the windshield**

Newton’s second law for a system: $\vec a_{\mathrm{sys}}=\frac{\sum\vec F}{m_{\mathrm{sys}}}=\frac{\vec F_{\mathrm{net}}}{m_{\mathrm{sys}}}$

  - Calculate the acceleration of the water drop:

$$
a=\frac{F_{\mathrm{net}}}{m}=\frac{4.0\times10^{-5}}{8.2\times10^{-6}}
$$

$$
a=4.9\,\mathrm{m/s^{2}}
$$

- The answer is therefore **D**

---

### Newton's Third Law


- Newton's first and second laws of motion deal with **multiple forces** acting on **a single object**
- Newton’s **third law** describes the interaction of **two objects** in terms of the **paired forces** that each exerts on the other
- **Newton's third law** states that if Object A exerts a force on Object B, then Object B will exert a force on Object A which is equal in magnitude but opposite in direction
- When two objects interact, the forces involved arise in pairs
  - These are often referred to as **third-law pairs**
- In vector form, Newton's third law is written as:

$$
\vec{F}_{A\,\mathrm{on}\,B}\,=\,-\,\vec{F}_{B\,\mathrm{on}\,A}
$$

- The minus sign shows that the two forces act in **opposite directions**
- A Newton's third law force pair must be:
  - The **same type** of force
  - The **same magnitude**
  - **Opposite** in **direction**
  - Acting on **different objects**
- Newton’s third law explains the forces that enable someone to walk
- The image below shows an example of a pair of equal and opposite forces acting on two objects (the ground and a foot):

> **Figure:** A shoe presses against the ground. The force of the foot on the ground and the force of the ground on the foot point in opposite directions.

> **Caption:** ***Newton's third law pairs are applied to a foot hitting the ground. The foot pushes the ground backward, and the ground pushes the foot forward.***

- The **foot** pushes on the **ground** and the **ground** pushes back on the **foot**
  - Both of these forces are **static friction** forces, acting **parallel** to the ground
  - The forces are of **equal magnitude**
  - The forces are **opposite in direction**
  - The forces are acting on **different objects** (the foot and the ground)

##### Examiner Tips and Tricks

It is a common error to misidentify the forces acting in a third law situation. The image shows only the horizontal pair: the static friction force of the foot on the ground and the static friction force of the ground on the foot. There is also a vertical pair: the ground pushes up on the foot, and the foot pushes down on the ground, and these are both normal forces. You may have identified the downward force on the ground as weight. The magnitude of the normal force of the foot acting on the ground is equal to the person's weight (assuming only one foot is on the ground and the person is not accelerating up or down), which is where the confusion arises.

Remember that for a third law pair of forces, they must be the same type of force. So if you are considering the weight of the person, you actually mean the gravitational pull of the Earth on the person. Therefore, the third law pair would be the gravitational pull of the person on the Earth.

It can be very helpful to simplify the language when you deal with third law pairs and just describe the force as a push or a pull to start with.

A good framework for this is a three-part label: Object A pushes/pulls on Object B, and Object B pushes/pulls on Object A.

From here you can see if you are dealing with a third law pair and add in the extra detail from there.

##### Worked Example

A physics textbook is at rest on a lab bench. Student A draws a free-body diagram for the book and labels the forces acting on it.

> **Figure:** Diagram showing a book resting on a table with arrows indicating the reaction force upward and the weight of the book downward. Labels point to "BOOK" and "TABLE".

Student A says the diagram is an example of Newton's third law of motion. Student B disagrees and says the diagram is an example of Newton's first law of motion.

Indicate which student is correct and justify your reasoning.

**Answer:**

**Step 1: State Newton's first law of motion**

  - Objects will remain at rest or move with a constant velocity unless acted on by a net force

**Step 2: State Newton's third law of motion**

  - If Object A exerts a force on Object B, then Object B will exert a force on Object A which is equal in magnitude but opposite in direction

**Step 3: Check if the diagram satisfies the conditions for identifying Newton's third law**

  - A Newton's third law force pair must be:
    - The **same type** of force
    - The **same magnitude**
    - **Opposite** in **direction**
    - Acting on **different objects**
  - The forces acting on the book are **not the same type**
    - The forces acting on the book are **weight** and **normal force**
  - The forces are **not acting on different objects**
    - Both forces are acting on the book
  - Therefore, this is **not** an example of Newton's third law
    - This is an example of Newton's first law

**Step 4: Indicate which student is correct**

  - **Student B** is correct

**Step 5: Justify your reasoning**

  - The clue is the **free-body diagram**; these only apply to **multiple forces** acting on **one object**
  - The forces acting on the book are of equal magnitude and in opposite directions, so there is zero net force acting on the book and it remains at rest on the lab bench

> **Figure:** Two diagrams of a book on a table. Left: a gravitational force pair, the Earth pulling the book down and the book pulling the Earth up, both labeled F g. Right: a normal force pair, the table pushing the book up and the book pushing the table down, both labeled F N. Captions explain that each pair is the same type of force, equal in size and opposite in direction.

- To apply **Newton's third law** to this situation, the interaction between **two objects** must be considered
  - The **book** pushes on the **table** and the **table** pushes back on the **book**
    - These are both **normal forces** of equal magnitude and opposite direction
  - The **book** pulls on the **Earth**, the **Earth** pulls on the **book**
    - These are both **gravitational** forces (the gravitational pull of the Earth on the book, and the gravitational pull of the book on the Earth) of equal magnitude and opposite direction

##### Examiner Tips and Tricks

Just because you see two forces of equal magnitude acting in opposite directions doesn't mean they are a Newton's third law force pair! The confusion often arises in the book example because the normal force exerted by the table on the book is equal in magnitude and opposite in direction to the book's weight.

You must remember to apply the specific criteria; a Newton's third law pair must meet **all** of the criteria.

---

## Tension

### Tension


##### Tension force

##### Ideal pulleys

- An **ideal pulley** is a pulley that
  - has **negligible mass**
  - **rotates** about an **axle** through its **center of mass** with **negligible friction**

##### Ideal pulley system

> **Figure:** A close-up view of an old, weathered metal pulley with a thick rope running through the wheel, used for lifting or moving heavy objects.

> **Caption:** ***An ideal pulley system has negligible mass and negligible friction and rotates around a fixed axle***

- An ideal pulley has **negligible mass** so should **not be considered** as part of the mass of a system
- A pulley enables the **motion** and **change in direction** of any **objects** attached to the string, cable or chain
- When an ideal string passes over an ideal pulley, the **tension** is the **same** on **both sides** of the pulley
  - The pulley changes the **direction** of the tension force, but not its **magnitude**
- If a pulley has **nonnegligible mass**, the tensions on the two sides can be **different**
  - For example, when the pulley's rotation speeds up, the side of the string pulling it in the direction it turns has the **greater** tension

##### Examples of pulleys in action

> **Figure:** Two pulley systems. Left: two hanging blocks connected by an ideal string over an ideal pulley; one block accelerates upward and the other downward. Right: a block on a table connected by an ideal string over an ideal pulley to a hanging block; the block on the table accelerates to the right and the hanging block accelerates downward.

> **Caption:** ***An ideal pulley has negligible mass and negligible friction.***

- Pulleys have many **practical applications**, including the movement of heavy objects
- For example, **boats** are **unloaded** using a pulley system
  - When a force is applied to the rope on one side of the pulley, this moves the object out of the boat, which is on the other side of the pulley

##### Using a pulley to unload a boat

> **Figure:** A person on a dock pulls a rope that runs over a pulley at the end of a movable arm, lifting a crate from a boat.

> **Caption:** ***A force applied to a rope running over a pulley makes it easier to move heavy objects***

##### Tension force

- Tension is the **macroscopic net result of forces** that segments of a **string**, cable, chain, or similar system exert on each other in response to an **external force**
  - Tension in a **vertical system** with a string or similar object often arises from the external **gravitational force**
  - Tension in a **horizontal system** with a string or similar object often arises from the external forces of **friction** or another **contact force**

##### Examiner Tips and Tricks

Don't assume that the tension in a string always equals the weight of the hanging object. This is only true when the object is at rest or moving at a constant velocity.

If a hanging block of mass *m* accelerates downward with acceleration *a*, Newton's second law gives $F_{_T}=\,m(g-\,a)$, so the tension is less than the block's weight. If it

accelerates upward, ${F}_{T}=\,m(\varrho+\,d)$, so the tension is greater than its weight.

The same goes for the force on a pulley: work it out from the tension in the string, not from the weight of the hanging block.

> **Figure:** Diagram showing forces in a string. Left: repulsive electron forces. Right: at tension, attractive forces, uneven electrons, temporary dipoles form.

> **Caption:** ***When a string is under tension there are attractive forces between oppositely charged particles.***

##### Examples of tension applied horizontally and vertically

> **Figure:** A setup for measuring wire extension: copper wire clamped with wooden blocks, ruler for measurement, tape marker, pulley, weights, and G-clamp securing to end of the wire to the bench

> **Caption:** ***Tension is applied to the wire by weights added to the vertically hanging end and the contact force provided by the G-clamp***

---

### Tension in Ideal & Non-Ideal Strings


##### Tension in ideal strings

- An **ideal string** has **negligible mass** and does not stretch when under tension
  - An ideal string is described as **inextensible**
- An ideal string can also refer to an ideal
  - cable
  - chain
  - wire
  - rope
- The **tension** in an ideal string is the **same** at **all points** within the string
- Ideal strings do **not exist** in reality, but they are used in model systems to simplify calculations

> **Figure:** Repulsive forces between electrons in neighboring atoms of an inextensible string, equal whether string is under tension or not.

> **Caption:** ***A light inextensible string under and not under tension both have equal repulsive forces between electrons.***

##### Worked Example

A person of mass 55 kg has fallen off a slack line stretched under tension between the peaks of two mountains. The person is suspended by a light inextensible string at the midpoint of the slack line, equidistant from each peak. The weight of the person has

caused the slack line to sink at an angle of 4.0° to the horizontal. The person and the slack line are stationary.

> **Figure:** A person is hanging from the middle of a slack line. Tension forces TL and TR are shown at 4-degree angles. Cartesian plane axes are labeled.

Which of the following gives the magnitude of the tension in the slack line?

**A.** 390 N

**B.** 540 N

**C.** 3900 N

**D.** 7700 N

**Answer:**

The correct answer is C

**Step 1: List the known quantities**

  - Mass of the person, *m* = *55 kg*
  - Angle of the slack line to the horizontal, *θ* = *4*.*0*°
  - Acceleration due to gravity, $g=9.8\,\mathrm{m/s^2}$

**Step 2: Analyze the scenario**

  - The slack line is assumed to be an ideal string
    - So tension is uniform along it
    - Its mass is negligible
  - The slack line is not completely horizontal because of the person's weight
    - This means the slack line has both vertical and horizontal components of tension
  - The system is stationary and both sides make the same angle with the horizontal, so the magnitude of the tension in the left side $T_{\mathrm{{L}}}$ must equal the magnitude of

the tension in the right side $T_{\mathrm{{q}}}$

  - So, $T_{\mathrm{{L}}}=\ T_{\mathrm{{R}}}=\ T$

**Step 3: Determine the vertical component of the tension in the slack line**

- Draw a diagram and label the sides of the tension triangle in relation to the angle to the horizontal, 4.0°

> **Figure:** A nearly horizontal cable and a horizontal reference form a right triangle. The angle at the support is 4°. The opposite, adjacent and hypotenuse sides are labeled for the sine ratio.

- Determine the correct trigonometric function to calculate the vertical component of tension ${\mathbf{}}T_{\mathbf{}}$

$$
\mathrm{opposite}=\mathrm{sin}\ \theta\times\mathrm{hypotenuse}
$$

$$
T_{y}=\ T\operatorname{sin}4.0^{\circ}
$$

**Step 4: Resolve the system of forces acting on the slack liner vertically**

$$
F_{\!g}=\ T_{\mathrm{L}}\sin4.0^{\circ}+\ T_{\mathrm{R}}\sin4.0^{\circ}
$$

$$
F_{\frac{g}{g}}=2\,T\,\mathrm{sin}\,4.0^{\circ}
$$

**Step 5: Calculate the magnitude of the tension in the slack line**

$$
F_{g}=\,m g=2\,T\,\mathrm{sin}\,4.0^{\circ}
$$

$$
T={\frac{m g}{2\sin4.0^{\circ}}}
$$

$$
T={\frac{55\times9.8}{2\times\sin4.0^{\circ}}}
$$

$$
T=3863\,\mathrm{N}\approx3900\,\mathrm{N}
$$

- Therefore, option **C** is correct

##### Tension in non-ideal strings

- In a string with **nonnegligible mass**, **tension** may **not** be the **same** at all points within the string
  - So a nonideal string has an **extension** that may **not be the same** at all points
- In a hanging string with mass, each segment supports the **weight** of the string **below** it
  - So the tension in a **hanging chain** is **greater toward the top** of the chain, where it supports the most weight
- A nonideal string can also refer to a nonideal
  - cable
  - chain
  - wire
  - rope
- In **reality** all strings are **nonideal**
  - There is more extension at some points than at others

##### A nonideal string under tension

> **Figure:** Comparing non-ideal string under tension and non-tension, showing repulsive and attractive electric forces, notes on dipoles, and electron distribution in atoms.

> **Caption:** ***A non-ideal string extends by different amounts at different points***

---

## Gravitational Force

### Newton's Law of Gravitation


##### Newton's law of gravitation equation

- **Newton’s law of universal gravitation** describes the **gravitational force** between **two objects** or systems as:
  - **directly proportional** to each of their **masses**
  - **inversely proportional** to the **square** of the **distance** between the systems’ centers of mass
- Newton's law of universal gravitation applies between **any two objects** or systems with mass
  - For example, between the Earth and the Sun or the Earth and the Moon
  - Close to the Earth's surface, the distance to the Earth's center barely changes, so the gravitational field there can be treated as **uniform**
- Although planets are not point masses, their **separation** is much **larger** than their **radius**
  - Therefore, Newton’s law of gravitation applies to planets orbiting the Sun
- Recall that the **mass of a uniform sphere** can be considered to be a **point mass** at its **center**
  - So the **gravitational field** around a **uniform sphere** is **identical** to that around a **point mass**
- The equation for Newton's law of universal gravitation is given by:

$$
|\widetilde{F}_{\,g}|\,=\,G\frac{m_{1}m_{2}}{r^{2}}
$$

- Where:

Magnitude of the gravitational force between two objects, measured in $\mathrm{N}$: $|\vec F_g|$.

$$
\mathrm{N}
$$

Universal gravitational constant: $G=6.67\times10^{-11}\,\mathrm{m^{3}/(kg\,s^{2})}$

  - $m_{1}=$ mass of object 1, measured in *kg*
  - $m_{2}=$ mass of object 2, measured in *kg*
  - *r* = the distance between the centers of mass of the two objects, measured in *m*

> **Figure:** Diagram showing gravitational force (Fg) between two masses, m1 and m2, at distance r. Arrows indicate the forces toward each other.

> **Caption:** ***Newton's law of universal gravitation says that the gravitational force Fg is equal to G times the mass of both objects m1 and m2 divided by the square of the distance between the centers of mass r***

$$
|\vec F_g|\propto\frac{1}{r^{2}}
$$

  - This means that when the distance between the masses is doubled, the gravitational

$$
\frac{F_2}{F_1}=\left(\frac{r_1}{r_2}\right)^2=\left(\frac{1}{2}\right)^2=\frac{1}{4}
$$

##### Worked Example

A satellite of mass 6500 kg is orbiting the Earth at 2000 km above the Earth's surface. The gravitational force between them is 37 kN.

Which of the following is the mass of the Earth? The radius of the Earth is 6400 km.

**A.**$6.02\times10^{18}\ \mathrm{kg}$

**B.**$3.41\times10^{23}\,\mathrm{kg}$

**C.**$3.50\times10^{24}\ \mathrm{kg}$

**D.**$6.02\times10^{24}\ \mathrm{kg}$

**Answer:**

The correct answer is D

**Step 1: Analyze the scenario**

- Draw a diagram to show all the known quantities

> **Figure:** Gravitational forces between Earth and a satellite. Earth’s radius is 6400 km, the distance to the satellite is 2000 km, and m2 equals 6500 kg. The mass of the Earth m1 is unknown.

  - The object model is used in this scenario
  - *r* is the distance between the center of the Earth and the satellite equal to the radius of the Earth *R* plus the height of the orbit of the satellite *h*

$$
\begin{array}{c}{{a_{\quad T}=R+h}}\\ {{\mathrm{Step}\bar{2}:\mathrm{List~the~known}\mathrm{quantities}}}\end{array}
$$

Satellite mass: $m_s=6500\,\mathrm{kg}$; orbital altitude: $h=2000\,\mathrm{km}=2.0\times10^{6}\,\mathrm{m}$; gravitational force: $F_g=37\,\mathrm{kN}=3.7\times10^{4}\,\mathrm{N}$; Earth’s radius: $R_E=6400\,\mathrm{km}=6.4\times10^{6}\,\mathrm{m}$; and $G=6.67\times10^{-11}\,\mathrm{N\,m^{2}/kg^{2}}$.

**Step 3: Calculate the distance between the center of the Earth and the satellite** *r*

$$
r=\,R\,+\,h
$$

$$
r=(6.4\times10^{6})+(2\,\times\,10^{6})
$$

$$
r=8.4\times10^{\mathrm{o}}\,{\mathrm{m}}
$$

**Step 4: Rearrange the equation for Newton's law of universal gravitation to make the mass of the Earth** $I I J_{1}$ **the subject**

$$
|\vec{F}_{\,g}|\,=\,G\frac{m_{1}m_{2}}{r^{2}}
$$

$$
|\vec{F}_{\widetilde{\cal S}}|r^{2}=\,G m_{_1}m_{2}
$$

$$
|\vec F_g|=G\frac{m_1m_2}{r^{2}}
$$

**Step 5: Substitute the known quantities into the rearranged form of the equation to calculate the mass of the Earth** $T T_{1}$

$$
m_{_1}=\,{\frac{(37\times10^{3})(8.4\times10^{6})^{2}}{(6.67\times10^{-11})\times\,6500}}
$$

$$
m_{_1}=6.02\times10^{24}\,\mathrm{kg}
$$

- The answer is therefore **D**

##### Examiner Tips and Tricks

Remember to **add together** the height above the surface of the planet *h* and its radius *R* to obtain the value of *r*. The distance *r* is measured from the **center** of mass, which is the **center** of the planet.

> **Figure:** Earth's radius (R) with the center of mass, the height of orbit (h) above Earth’s surface, and the orbital radius (r), calculated as R plus h.

Make sure to **square** the separation *r* in the equation!

---

### Gravitational Force


- The **gravitational force** between two objects or systems is **attractive**
  - An attractive force is a force that pulls objects **together**
- There is a **universal force of attraction** between all matter with **mass**
  - The gravitational force is always exerted along the line connecting the **centers of mass** of the two interacting systems
  - The gravitational force on a system can be considered to be exerted on the system’s **center of mass**

> **Figure:** Diagram showing a dancer's center of mass attracting to Earth's center of mass due to gravitational force, with labels explaining the concept.

> **Caption:** ***The gravitational force between two masses is attractive and acts from their centers of mass***

- **Gravitational force** has an **infinite range**, meaning it affects all objects in the universe
  - Objects with a **large mass** (such as planets) exert a **greater gravitational force** on nearby objects
  - Objects with a **small mass** exert a **smaller gravitational force** (almost negligible between atoms)
- The Earth's **gravitational force** is the centripetal force that keeps the **Moon** in a **circular orbit** around the Earth

##### Gravitational force as centripetal force

> **Figure:** The orbital velocity of a satellite is tangent to the circular path. Gravity on the satellite points inward and provides the centripetal force.

> **Caption:** ***A satellite in orbit around the Earth travels in circular motion due to the gravitational force from the Earth***

##### Gravitational force between two systems

- The **relative position** between the **centers of mass** of two systems can change due to:
  - one or both objects **orbiting** the other
  - one or both objects **moving away** from each other
- When the **relative position** of the **centers of mass changes** but the change in the **gravitational force** is **negligible**, then the **gravitational force** is considered **constant**
  - The **gravitational force** is considered **constant** at **all points between** the **initial** and **final positions** of the systems

> **Figure:** Earth's orbit around the Sun with vectors indicating gravitational force pulling toward the Sun and instantaneous velocity at perpendicular tangents.

> **Caption:** ***The magnitude of the gravitational force on the Earth is approximately constant as it orbits the Sun, because its distance from the Sun barely changes. The direction of the***

> **Caption:** ***force changes continuously***

- The **change** in the **separation** of the two systems' centers of mass has to be **very small** compared with the separation itself to create a **negligible change** in the **gravitational force** between them

##### Satellite moving away from the Earth

> **Figure:** A satellite in orbit around Earth with labeled vectors (r1, r2) and equations indicating orbital changes (Δr, r2-r1). The satellite is in Orbit 1 and then Orbit 2.

> **Caption:** ***A small change in orbital radius from orbit 1 to orbit 2 will create a negligible change in the gravitational force between the two systems***

---

### Gravitational Field


- A field models the effects of a **noncontact force** exerted on an **object** at various **positions** in space
  - A **noncontact force** is a force that occurs between objects or systems **without** them **touching** each other
- A **gravitational field** is a region of space where a mass experiences a force due to the gravitational attraction of another mass
- The force experienced by a mass is called the gravitational force, and its direction can be shown using **vectors**
  - The direction of the **vector** shows the direction of the **gravitational force** that would be exerted on a **mass** if it were placed at that position in the field
  - These vectors are known as **field lines** (or 'lines of force')
- The **gravitational field** of a mass is always **directed toward** the **center** of that mass
  - This is because gravitational forces are **attractive only** (they are never repulsive)
  - Therefore, masses **always** attract each other via the gravitational force
- Where two or more masses are present, the **net gravitational force** on an object is the **vector sum** of the gravitational forces from each mass
  - For example, an object on the line between the Earth and the Moon experiences two gravitational forces in **opposite directions**, so the magnitude of the net force is the **difference** between them
  - In the same way, the **net gravitational field** at a point is the **vector sum** of the fields from each mass

##### Representing gravitational fields

- The **direction** of a **gravitational field** is **represented** by **gravitational field lines**
  - Therefore, gravitational field lines also show the direction of **acceleration** of a point mass placed in a field
- The **strength** of a **gravitational field** is **represented** by the **density** of the **gravitational field lines**
  - The **closer** the **field lines** then the **stronger** the **gravitational field**
  - At the same distance from its center, an object with a **larger mass** will have a **stronger gravitational field**
  - For example, the gravitational field strength*g* of the Moon is less than that of the Earth

##### Nonuniform gravitational field

- The gravitational field around a point mass will be **radial** in shape, and the field lines will always point **toward** the **center of mass**
  - For example, an object **far away** from the surface of the Earth in space experiences a gravitational force from the Earth's **radial field**
- Radial fields are considered **nonuniform fields**
  - The **gravitational field strength***g* is different depending on the distance from the center of the point mass

##### Object in a radial gravitational field

> **Figure:** Gravitational field arrows point toward the center of Earth. A small nearby object experiences a force in the direction of the local field.

> **Caption:** ***A small mass experiences a gravitational force within the gravitational field of a larger mass and is attracted toward the center of the larger mass***

##### Uniform gravitational field

- In a **uniform gravitational field**, the field strength is the same at all points
- It can be represented by **equally spaced parallel field lines**
  - No matter how far away an object is from the center of mass, but still within the **uniform field**, the **gravitational field strength** *g* is the **same**
- For example, an object on or near the **Earth's surface** experiences a gravitational force due to the Earth's approximately uniform gravitational field where *g* = *9*.*8 N*/*kg*

##### Gravitational field lines

> **Figure:** Comparison of non-uniform gravitational field lines of a point mass, radially inward, with uniform gravitational field lines, equally spaced and parallel, near Earth's surface.

> **Caption:** ***A radial field around a point mass has field lines directed toward the center of the point mass. A uniform gravitational field at a surface has field lines directed toward the surface***

---

### Acceleration Due to Gravity


- If the **gravitational force** is the **only force** exerted on an object, the observed **acceleration** of the object in $\scriptstyle\mathrm{m/{s^{2}}}$ is numerically **equal** to the **magnitude** of the **gravitational field strength** in *N*/*kg* at that location
  - When expressed in $\scriptstyle\mathrm{m/s^{2}}$ this is called the **acceleration due to gravity**
- Near the surface of Earth
  - the strength of the gravitational field is *g* = *9*.*8 N*/*kg*
  - the acceleration due to gravity is $g\,=\,9.8\,\operatorname{m/s^{2}}$

##### Objects in free fall without air resistance

- A **vacuum** is a space that contains no matter, so there are **no particles** to exert frictional forces on a falling object
  - When objects fall in a vacuum, there is no air resistance or liquid resistance so the only force acting on them is the force of **weight**

$$
\mathrm{Weight}\,=\,m g
$$

- Newton's second law of motion describes acceleration as:

$$
a={\frac{F}{m}}
$$

- Where:
  - *a* = acceleration, measured in $\operatorname{Tn}/\operatorname{{s}}^{2}$
  - *F* = net force exerted on object, measured in newtons (*N*)
  - *m* = mass of object, measured in kilograms (*kg*)
- Since the only force acting on a falling object in a vacuum is weight, the equation can be expressed as

$$
a={\frac{\mathrm{Weight}}{m}}
$$

- Weight is the product of mass and gravitational field strength, so the equation can be expressed as

$$
a={\frac{m\mathrm{g}}{m}}
$$

- Here, the masses cancel each other out

$$
a=\frac{J\hbar g}{J^{2}}
$$

- So, for objects falling in a vacuum

$$
a\,=\,g
$$

- Where:
  - *g* = acceleration due to gravity, measured in $\operatorname{I\!D}S^{2}$
- This also applies when **air resistance** is **so small** that it can be **disregarded**
  - When air resistance is described as **negligible**, the object can be **treated** as falling in a vacuum
- On Earth when **air resistance** is considered **negligible** all **objects in free fall** will accelerate toward the Earth's center of mass at $g=9.8\,\mathrm{m/s^2}$ regardless of their mass

##### Objects falling with air resistance

- When objects fall through a **fluid** (liquid or gas), the fluid exerts a **frictional force** on the object as it falls
- When an object falls through **air**, it experiences **air resistance**
  - Air resistance is a **frictional** force produced by collisions with air particles as the object moves through the air
- Objects of different **surface area** and **mass** will travel at **different speeds** through a fluid due to the **air resistance**

##### Acceleration of falling objects with air resistance

> **Figure:** Two balls drop from the same height. With air resistance present, the longer downward velocity arrow identifies the faster-falling ball.

> **Caption:** ***Two objects with different masses will fall to Earth with different acceleration when air resistance is present.***

---

### Gravitational Field Strength Equation


$$
|\vec g|=\frac{|\vec F_g|}{m}
$$

test object of mass, *m*, to the mass of the **test object**, *m*

- Consider the **Moon** in orbit around the **Earth**:
  - The Earth is the system of mass *M* that creates the gravitational field of magnitude

$$
|{\vec{g}}|
$$

  - The Moon is the test object of mass *m* within the Earth's gravitational field

$$
|\vec g|=\frac{|\vec F_g|}{m}
$$

> **Figure:** A force arrow originates at the Moon and points toward the center of Earth. The force on the Moon is due to Earth’s gravity.

> **Caption:** ***The Earth of mass M is the system that creates the gravitational force Fg on the moon which is a test mass m***

- This defines the **gravitational field strength** formula:

$$
|\vec{g}|=\,\frac{|\vec{F}_{g}|}{m}
$$

- Where:

The gravitational field strength is the magnitude of the gravitational field, measured in $\mathrm{N/kg}$: $|\vec g|$.

Gravitational force magnitude, measured in $\mathrm{N}$: $|\vec F_g|$.

  - *m* = mass of test object, measured in *kg*
- This is also equal to:

$$
\vert\vec{g}\vert=\,G\frac{M}{r^{2}}
$$

- Where:
  - *G* = universal gravitational constant $=6.67\times10^{-11}\,\mathrm{N\,m^2/kg^2}$
  - *M* = the **mass** of the system creating the gravitational field, measured in *kg*
  - *r* = the **distance** from the center of mass of the system creating the gravitational field to the point in the field, measured in *m*
- At the surface of a planet, *r* is the radius of the planet

The gravitational field strength at distance $r$ from a spherical planet of mass $M$ is $g=\frac{GM}{r^{2}}$.

At the same radius, gravitational field strength is directly proportional to the planet’s mass: $g\propto M$. Doubling the planet’s mass doubles $g$.

For a fixed planet mass, gravitational field strength decreases with the square of distance: $g\propto\frac{1}{r^{2}}$.

radius has one quarter of the gravitational field strength at its surface

The field strength does not depend on the test object’s mass $m$.

##### Derived equation

The gravitational field from a source mass is the force per unit test mass: $|\vec g|=\frac{|\vec F_g|}{m}$.

test object of mass, *m*, to the mass of the **test object**, *m*

$$
|{\vec{g}}|={\frac{|{\vec{F}}_{g}|}{m}}\,=\,G{\frac{M}{r^{2}}}
$$

##### Derivation:

**Step 1: Identify the fundamental principles**

- Newton's second law

$$
\vec{F}_{\mathrm{net}}=m\vec{a}
$$

- Newton's law of gravitation

$$
|\widetilde{F}_{\,g}|\,=\,G\frac{m_{1}m_{2}}{r^{2}}
$$

**Step 2: Apply the specific conditions**

- **Newton's second law**
  - When the **gravitational force** is the **only force** exerted on an object, the

**acceleration**, $\vec{d}$ , is equal to the **gravitational field**, $\stackrel{\rightarrow}{\mathcal{D}}$

$$
a=|\vec g|
$$

$$
\bigg\vert^{\frac{\vec{F}}{F}}{}_{\mathrm{net}}\bigg|\;=\;\vert\vec{F}_{g}\vert\;=\;m\vert\vec{g}\vert
$$

- **Newton's law of gravitation**
  - The mass of the system creating the gravitational field is *M* which represents $T I_{\mathbf{\delta}}$
  - The mass of the test object in the gravitational field is *m* which represents $m_{\mathrm{2}}$

$$
|\vec{F}_{g}|=\,G\frac{M m}{r^{2}}
$$

**Step 3: Combine and simplify the two conditions**

- The gravitational force from Newton's second law equals the gravitational force from Newton's law of gravitation

$$
m|\vec{g}|\,=\,\hat{\overline{{{F}}}}_{g}|\,=\,G\frac{M m}{r^{2}}
$$

- Divide by the test mass *m*

$$
\frac{{\mathcal H}|{\tilde{g}}|}{{\mathcal H}}\,=\,\frac{|\stackrel{\leftrightarrow}{F}_{g}|}{m}=\,G\frac{M y}{{\mathcal M}^{2}}
$$

- Simplify

$$
|\:\vec{g}|\,=\,\frac{|\vec{F}_{g}|}{m}\,=\,G\frac{M}{r^{2}}
$$

---

### Weight


##### Calculating weight

- The **gravitational force** exerted by an astronomical body on a relatively **small nearby object** is called **weight**
  - For example, the **Earth** is the astronomical body that exerts a **gravitational force** on a **person**, a relatively small object **standing** on the surface nearby
- An object with mass has the **same mass everywhere** in the universe
  - Mass is a measure of the amount of **matter** a body or substance is composed of
  - Mass is a measure of an object's inertia
- The **weight** of an object is determined by the **magnitude of the gravitational field** at the object's position
  - A person of mass 70 kg has a greater weight force on Earth than on the Moon because the gravitational field strength on the Earth is greater

> **Figure:** Comparison of weight on Earth and the Moon. A person of mass 70 kg weighs 686 N on Earth, where g = 9.8 N/kg, and 114 N on the Moon, where g = 1.63 N/kg.

> **Caption:** ***A mass in a stronger gravitational field will have a larger weight***

##### Weight on a free-body diagram

- On a free-body diagram, the weight of an object is drawn as an arrow from the object pointing **toward the center** of the astronomical body (downward near Earth's surface)
- Acceptable labels for this force include:
  - ${F}_{\mathbf{\Lambda}_{g}}$, *W* or *mg*
  - a label naming the interaction, e.g. $F_{\mathrm{Earth\;on\;block}}$
- *g* or *G* on its own is **not** an acceptable label, because neither is a force
  - *g* is the gravitational field strength and *G* is the universal gravitational constant

##### Derived equation

- The **gravitational force** exerted by an astronomical body on a relatively **small nearby object** is called **weight**

$$
\mathrm{Weight}\,=\,F_{\ _{\mathcal{S}}}\,=\,m g
$$

##### Derivation:

**Step 1: Identify the fundamental principle**

- Newton's second law

$$
\vec{F}_{n e t}=\,m\vec{a}
$$

- Where:
  - $\vec{F}_{n e t}$ = net force exerted on the system
  - *m* = mass of the system
  - $\vec{d}$ = acceleration of the system

**Step 2: Apply the specific conditions**

- When the **gravitational force** is the **only force** exerted on an object, its acceleration, *a*, toward the center of the astronomical body is equal to the magnitude of that body's **gravitational field**, *g*, at the object's position
- Hence, *a* = *g*

$$
F_{\mathrm{net}}=\ F_{g}=\ m g
$$

- The **gravitational force** exerted by an astronomical body on a relatively **small nearby object** is **weight**

$$
\mathrm{Weight}=F_g=mg
$$

##### Weightlessness

- A system appears **weightless** when either:
  - there are **no forces** exerted on the system
  - the **force of gravity** is the **only force** exerted on the system
- When there are **no forces** exerted on the system, the object must be **very far from** every **other object**, so that the gravitational force exerted on it is **negligible**
  - The gravitational force never becomes exactly zero, but it becomes negligible when the distance to every other object is very large, for example deep in space, far from any star or planet
- A very distant object could then have almost '**zero weight**', because the **gravitational field strength** at its position is almost **zero**
  - This is shown by the gravitational field strength formula and the equation for **calculating weight**

$$
g={\frac{G M}{r^{2}}}\approx0\;\;\;\mathrm{when}\;r\,\mathrm{i}{\mathrm{s}}\;\mathrm{very\;large}
$$

$$
F_{g}\,=\,m g\approx0
$$

> **Figure:** A person floats far from other bodies. Arrows marked with the infinity symbol indicate the large distances to surrounding stars and planets.

> **Caption:** ***An object very far from all other objects has a negligible gravitational force exerted on it.***

- When the **force of gravity** is the **only force** exerted on the system, then the system is in free fall
  - An object is in free fall only when **air resistance** is **negligible**

> **Figure:** A person is falling with arms outstretched. An arrow points downward indicating weight as the only acting force, with text below: "Negligible air resistance, so the only force acting is weight."

> **Caption:** ***When there is no air resistance acting on a falling object then it is in free-fall due to the gravitational force.***

- On Earth, when an object is in **equilibrium**, the normal force between the object and the surface is equal to the **force of gravity**,  resulting in a **net vertical force** of **zero**
  - Weightlessness is experienced when the **normal force** between an object and a surface is **zero**, resulting in the object **losing physical contact** with the surface
- **Astronauts** predominantly experience **weightlessness** due to being in **continuous free fall** around the Earth

---

### Apparent Weight


##### Apparent weight and normal force

- The **magnitude** of the **apparent weight** of a system is the **magnitude** of the **normal force** exerted on the system
  - The **apparent weight** of an object is the weight it **appears to be** and not the weight it **actually is**

$$
F_{\mathrm{apparent}}=|\vec F_N|
$$

- The normal force is the **perpendicular component** of the force exerted on an object by the **surface** with which it is in **contact**
  - For an object resting on a horizontal surface, the **normal force** acts upward, opposite to the object's **weight**

##### Normal force

> **Figure:** An object of mass m rests on a surface, with an upward normal force and a downward weight

> **Caption:** ***Normal forces act between touching objects and can support an object by balancing its weight***

- **Apparent weight** can be observed when an object is **immersed** in a fluid (liquid or gas)
  - The fluid exerts an upward **buoyant force** on the object, so a scale supporting the object reads **less** than the object's actual weight
  - The **buoyant force** is equal to the **weight** of the fluid displaced by the object

$$
F_{\mathrm{apparent}}=mg-F_b
$$

- Where:
  - *mg* = actual weight of the object, measured in N
  - $F_{b}$ = buoyant force, equal to the weight of fluid displaced, measured in N

##### Buoyant force

> **Figure:** An object of weight 6 N hangs from a spring scale. When it is lowered into water, the scale reads an apparent weight of 4 N, the buoyant force is 2 N and the water displaced weighs 2 N.

> **Caption:** ***The buoyant force on an object immersed in water is equal to the weight of the water displaced***

##### Apparent weight and gravitational force

##### Apparent weight for a system not accelerating

- Recall that an object's apparent weight is equal to the normal force exerted on it

$$
F_{\mathrm{apparent}}=|\vec F_N|
$$

- When the system is **stationary** or moving at **constant velocity**, the apparent weight is equal to actual weight

$$
|{\vec{F}}_{_\mathrm{N}}|=\,m g
$$

- If an object is placed on a **scale**, the scale will read the object's **actual weight**

##### Apparent weight for an accelerating system

- When a system has a nonzero vertical **acceleration**:
  - the **apparent weight** of the system can be **greater** than **or less** than the **actual weight**, depending on the **direction of acceleration**

$$
|{\vec{F}}_{_\mathrm{N}}|\star m g
$$

- If an object is placed on a **scale**, the scale will **not** read the object's **actual weight**
- The scale will read the object's **apparent weight**

##### Acceleration in the same direction as weight

- Consider an object in an elevator
- When the elevator **accelerates downward** it may be either:
  - moving **upward** and decelerating
  - moving **downward** and accelerating
- Apply Newton's second law to the vertical forces on the object to find apparent weight
  - Define downward as the **positive** direction
  - This means the downward acceleration is **positive**

$$
{\frac{\vec{R}}{a_{\mathrm{obj}}}}={\frac{\vec{F}_{\mathrm{net}}}{m_{\mathrm{obj}}}}
$$

$$
m a\,=\,m g\,-\,|\vec{F}_{\mathrm{N}}|
$$

$$
|{\vec{F}}_{\mathrm{N}}|=\ m g-\ m a
$$

- Therefore, when acceleration is in the **same** direction as weight, apparent weight is **less** than actual weight

##### Acceleration in the opposite direction to weight

- When the elevator **accelerates upward** it may be either:
  - moving **upward** and accelerating
  - moving **downward** and decelerating
- Apply Newton's second law to the vertical forces on the object to find apparent weight
  - Define downward as the **positive** direction
  - This means the upward acceleration is **negative**

$$
\stackrel{\vec{\sigma}}{a}_{\mathrm{obj}}=\frac{\vec{F}_{\mathrm{net}}}{m_{\mathrm{obj}}}
$$

$$
-m a\,=\,m g\,-\,{\bigg|}{\vec{F}}_{\mathrm{N}}{\bigg|}
$$

$$
|{\vec{F}}_{{\vec{\mathrm{N}}}}|=\ m g+\ m a
$$

- Therefore, when acceleration is in the **opposite** direction to weight, apparent weight is **more** than actual weight

##### Apparent weight of an object accelerating in different directions

> **Figure:** Three diagrams show the normal force on a person in an elevator: acceleration zero (F_N = mg), upward acceleration (F_N = mg + ma) and downward acceleration (F_N = mg − ma).

> **Caption:** ***The magnitude of the apparent weight of a person in an elevator changes depending on the direction of the acceleration***

##### Gravitational force equivalence principle

- The **equivalence principle** states that an **observer** in a **noninertial reference frame** is **unable to distinguish** between an object’s **apparent weight** and the **gravitational force** exerted on the object by a gravitational field
  - A **noninertial reference frame** is a reference frame that is **accelerating with respect** to an inertial reference frame

##### Moving in a noninertial reference frame

- An example of an object moving in a **noninertial reference frame** is when an **external net force** is applied to **accelerate** or decelerate a vehicle
  - The passengers and the car **no longer move together**
  - The inertia of the passengers causes them to resist a change in motion as the car accelerates and **moves differently from them**
- When a vehicle **accelerates,** an **object inside** will initially **move backward** relative to the vehicle as it **resists** the change in motion
- When a vehicle **decelerates,** an object in the vehicle will **continue to move forward** as it **resists** the change in motion

##### Resisting the change in motion of a moving vehicle

> **Figure:** Two images depict a car with a box on its roof. As the car moves forward, the box moves backward. When the car stops, the box moves forward and falls off.

> **Caption:** ***When a car starts to move a box on the top resists the change in motion and moves backward in the opposite direction.***

- The **equivalence principle** implies that experiencing a constant **acceleration,** *a*, not in a gravitational field is **equivalent** to being **at rest** in a **uniform gravitational field** with gravitational field strength, *g* where *a* = *g*
- For example, if an **elevator** is in space **beyond** the reach of a **gravitational field** and the elevator experiences a **constant acceleration** of $9.8\ m/{\mathrm{s}^{2}}$ then:

The objects in the elevator fall with a constant acceleration of $a=9.8\,\mathrm{m/s^{2}}$.

  - a person inside the elevator cannot tell the difference between being accelerated inside the elevator and being **stationary on Earth** where $g\,=\,9.8\,\operatorname{m/s^{2}}$

##### An elevator accelerating in space

> **Figure:** Elevator accelerating upward at 9.8 m/s². A ball inside is dropped and falls at 9.8 m/s² relative to the elevator, because the elevator is accelerating to meet it.

> **Caption:** ***An object dropped in an elevator that is accelerating at 9.8 m/s2 away from any gravitational field will also fall at 9.8 m/s2 relative to the elevator***

##### An elevator stationary on Earth

> **Figure:** A person holds a ball inside an elevator at rest on Earth. The local gravitational field strength is 9.8 N/kg downward.

> **Caption:** ***The person in the elevator cannot tell the difference between being stationary on Earth and accelerating at 9.8 m/s2 far away from any gravitational field***

- It can be shown algebraically in a noninertial reference frame that an object’s **apparent weight** and the **gravitational force** exerted upon it by a gravitational field appear **equal** to an observer also in the noninertial reference frame
- From the reference frame of the **accelerating elevator,** the **apparent weight** of the person is

$$
|{\vec{F}}_{N}|=m a
$$

- From the reference frame of the **stationary person** in the **stationary elevator on Earth,** their **apparent weight** is **equal** to their **actual weight**

$$
|{\vec{F}}_{{\cal N}}|=\ |\vec{F}_{g}|=\,m g
$$

- The two scenarios are equivalent
  - The **laws of physics** will work in exactly the **same** way for both

---

### Inertial vs Gravitational Mass


##### Inertial versus gravitational mass

##### Inertial mass

- Objects have inertial mass, or inertia
  - Inertia is a property that determines how much an **object’s motion resists changes** when interacting with another object
- Newton's second law is used to calculate **inertial mass**

$$
\vec{a}_{S y s}=\frac{\vec{F}_{n e t}}{m_{S y s}}\ \rightarrow\vec{F}_{n e t}=\ H_{S y s}\vec{\tilde{a}}_{S y s}
$$

##### Measuring inertial mass

- The **inertial mass** of an object can be determined by **applying a force** to **accelerate** the mass
  - This is commonly done by setting a mass **oscillating** on the end of a spring with a spring constant, *k*, and calculating the **time period**

##### Measuring inertial mass using a mass-spring system

> **Figure:** A physics experiment setup with a clamp stand, ruler, spring, mass hanger holding a mass, a nail as a marker, and a stopwatch displaying 0.00 seconds.

> **Caption:** ***Setting a mass on a spring oscillating to measure the time period of oscillating enables the inertial mass to be calculated***

- Set the mass oscillating and record the **time** for **10 oscillations** using a **stopwatch**
  - One oscillation involves the mass moving up to the top and back down to the bottom
- Divide the total time for the 10 oscillations by 10 to obtain the **time period**
  - The time period is the time for one oscillation
- Rearrange the equation for the period of a mass-spring system from the reference information to **calculate** the **inertial mass** of the object

$$
T_{\it3}=\,2\,\pi_{\displaystyle\sqrt{\frac{\,m\,}{\cal k}}}
$$

$$
m=\frac{k T^{2}}{4\pi^{2}}
$$

##### Gravitational mass

- **Gravitational mass** is related to the **force of attraction** between two systems with mass
- Newton's law of gravitation is used to calculate the gravitational mass

$$
|\widetilde{F}_{\ g}|=\,G\frac{m_{1}m_{2}}{r^{2}}
$$

##### Measuring gravitational mass

- The **gravitational mass** of an object can be determined by placing the object in a **gravitational field** and **measuring** the **gravitational force,** $F_g$ , on the mass
  - This is commonly done by balancing the mass on a set of **balance scales**
  - The magnitude of the **masses** needed for the scales to be balanced (sitting horizontally on the pivot) is equal to the gravitational mass of the object
- The balance scales below sit horizontally, showing that four single masses on the right equal the gravitational mass of the object on the left

##### Measuring gravitational mass using a balance scale

> **Figure:** A balance scale with a large gray mass on the left pan and several smaller gray masses on the right pan, illustrating a weight comparison.

> **Caption:** ***Balancing a mass on a balance scale to measure the magnitude of the mass needed to balance it gives the gravitational mass***

##### Equivalence principle

- **Inertial mass** and **gravitational mass** have been **experimentally verified** to be **equivalent**
  - Using the experimental methods above, the inertial and gravitational masses of an object are found to be the **same**
- Algebraically, this means

$$
|\stackrel{\tilde{F}}{F}_{\mathrm{net}}|=\,m_{\mathrm{sys}}a_{\mathrm{sys}}=|\stackrel{\rightharpoonup}{F}_{g}|=\,G\frac{m_{1}m_{2}}{r^{2}}
$$

$$
m_{\mathrm{sys}}a_{\mathrm{sys}}^{\phantom{A}}=G\frac{m_{1}m_{2}}{r^{2}}
$$

- So, when $m_{\mathrm{sys}}=\,m_{1}$

$$
a_{_\mathrm{sys}}\,=\,G{\frac{m_{2}}{r^{2}}}
$$

- Then the object **accelerates** at the same rate as the magnitude of the **gravitational field strength**

$$
a_{\mathrm{sys}}\,=\,|\,{\vec{\sigma}}\,|
$$

---

## Kinetic & Static Friction

### Kinetic Friction


- When **two surfaces** are in **contact** with each other, each surface exerts a **contact force** on the other
  - The component of the contact force **parallel** to the contact surface is called friction
- **Friction** between two **solid surfaces** is caused by **imperfections** in the contact surfaces of the objects moving or attempting to move over one another

> **Figure:** A crate slides along a surface. An inset magnifies the irregularities where the surfaces touch.

> **Caption:** ***Friction is caused by small imperfections in the contact surfaces of two objects moving relative to each other***

- There are two forms of friction:
  - kinetic friction
  - static friction

##### Kinetic friction

- **Kinetic friction** occurs when two surfaces in contact **move** relative to each other
  - The word kinetic means movement or motion
- The kinetic friction force is exerted in a **direction opposite** to the motion of each surface relative to the other surface

##### Components of friction

> **Figure:** A block slides to the right on a horizontal surface. The forces on it are the normal force upward, the gravitational force downward and kinetic friction to the left, opposite its motion.

> **Caption:** ***Friction acts parallel to the contact surfaces, opposite to the motion of one surface relative to the other, and perpendicular to the normal force***

- Kinetic friction between two surfaces in contact when one surface moves over the other:
  - **reduces** the **speed** of the two surfaces relative to each other
  - **increases** the **temperature** of the contact surfaces due to heating
- The force of **friction** between two surfaces does **not depend** on the **size** of the **surface area** of contact
  - The **magnitude** of the force of **friction** is determined by the **nature of the surfaces** in contact and the **normal force** acting between them

---

### Kinetic Friction Force Equation


- The **magnitude** of the kinetic friction force exerted on an object is the **product** of the **normal force** the surface exerts on the object and the **coefficient of kinetic friction**
- The magnitude of kinetic friction is given by the equation:

$$
|{\vec{F}}_{F,k}|=\,|\mu_{k}{\vec{F}}_{\mathrm{N}}|
$$

- Where:

$$
|\vec F_{f,k}|=\mu_k|\vec F_N|
$$

  - $\mu_{k}=$ coefficient of kinetic friction
  - ${\vec{F}}_{\mathbf{N}}={\vec{F}}_{\mathbf{N}}=$ normal force between the two contact surfaces, measured in *N*

> **Figure:** Diagram showing forces on an object: applied force, kinetic friction, gravitational force, and normal force. Directions and balance of forces indicated.

> **Caption:** ***Kinetic friction is equal to the coefficient of kinetic friction multiplied by the normal force***

##### Coefficient of kinetic friction

- The coefficient of friction does not have any units because it is a **ratio** of two forces between the two contact surfaces:
  - the frictional force
  - the normal force
- The **coefficient of kinetic friction** depends on the material properties of the surfaces that are in contact
  - Rough surfaces like brick or concrete have a higher coefficient of kinetic friction compared to smooth surfaces like ice or plastic
- The coefficient of kinetic friction does **not** depend on the mass of the object or on the area of the surfaces in contact
  - Adding mass to an object on a horizontal surface increases the normal force on it, so the kinetic friction force increases, but $l^{l}_{k}$ stays the same

##### Worked Example

A *12 kg* box is being pulled along a horizontal table by a parallel force of *70 N*. The coefficient of kinetic friction is 0.450.

Which of the following is the acceleration of the box?

**A.**$1.4\operatorname{m/s^{2}}$

**B.**$5.4\operatorname{m}/{\mathrm{s}^{2}}$

**C.**$16\,\mathrm{m/s^{2}}$

**D.**$54\,\mathrm{m/s^{2}}$

**Answer:**

The correct answer is A

**Step 1: Draw a free-body diagram of the scenario**

> **Figure:** Diagram of a box on a horizontal surface with forces: applied force 70 N to the right, kinetic friction to the left, normal force up, gravitational force down. Coefficient of kinetic friction 0.450.

**Step 2: List the known quantities**

- Mass of box, *m* = *12 kg*
- Forward force, *F* = *70 N*
- Coefficient of kinetic friction, $\mu_{k}=0.450$
- Acceleration due to gravity, $g\,=\,9.8\,\operatorname{m/s^{2}}$

**Step 3: Substitute the known quantities into the equation for kinetic friction**

$$
|{\vec{F}}_{F,k}|=\,|\mu_{k}{\vec{F}}_{\mathrm{N}}|
$$

$$
|\stackrel{\sim}{F}_{F,k}|=|\mu_{k}\stackrel{\rightharpoonup}{F}_{g}|=|\mu_{k}m g|
$$

$$
|\stackrel{\sim}{F}_{f,k}|=0.450\times\;12\times\;9.8
$$

$$
|\vec{F}_{F,k}|=\,52.9\,\mathrm{N}
$$

**Step 4: Substitute the known quantities into the equation for Newton's second law**

$$
\vec{a}_{\mathrm{sys}}=\ \frac{\vec{F}_{\mathrm{net}}}{m_{\mathrm{sys}}}
$$

$$
a_{\mathrm{sys}}=\frac{70-52.9}{12}
$$

$$
a_{\mathrm{sys}}=1.4\,\mathrm{m/s^2}
$$

---

### Static Friction


- **Static friction** may occur between the **contact surfaces** of two objects that are **not moving relative** to each other
  - **Static** means there is no relative motion between the two surfaces; the object itself may be moving, e.g. a box riding on an accelerating truck bed
- Static friction acts **until** the surfaces begin to slide over each other
- Static friction does not always oppose the motion of an object
  - It acts in whichever direction prevents the surfaces from slipping
  - For example, when a truck accelerates forward, static friction from the truck bed acts **forward** on a box riding on it, so the box accelerates with the truck
- For example, when applying a **forward force** to **try to move** a heavy object, static friction:
  - acts in the **opposite direction** to the applied force
  - **increases** to match the magnitude of the applied force
  - **prevents** the object from **moving**
  - continues to **increase until** it is finally **overcome** by the magnitude of the applied force, which results in the **object** beginning to **move**
- Once the surfaces slide over each other, kinetic friction acts instead

> **Figure:** A person pushing a cupboard with arrows indicating forces: friction left, applied force right, normal force up, and gravitational force down.

> **Caption:** ***When a force is applied to an object at rest, it will not move unless the applied force is greater than the maximum static friction force***

- When an object **moves initially,** it seems to **slip suddenly**
  - This sudden slip indicates the point at which **kinetic friction takes over** from static friction
- Less force is required to keep an object moving than to initially make it move
  - The **kinetic** friction force is less than or equal to the **maximum** static friction force, and is usually **smaller**
  - Before the object moves, static friction can take any value from zero up to this maximum, so it is only the **maximum** static friction that kinetic friction is compared with

$$
|\stackrel{\sim}{F}_{f,k}|\;\le\;|\vec{F}_{f,S,\mathrm{max}}|
$$

- Where:

The kinetic friction force magnitude, $|\vec F_{f,k}|$, is measured in newtons.

The maximum static friction force magnitude, $|\vec F_{f,s,\max}|$, is measured in newtons.

> **Figure:** Four diagrams of forces on a box: normal and gravitational force; static friction and applied force; max static friction and applied force; kinetic friction and applied force.

> **Caption:** ***When a force is applied to an object initially at rest, the magnitude and type of friction change depending on whether the object is stationary, on the point of moving or moving.***

- Making an **object heavier** increases the **normal force** on it, which increases the **maximum static friction** force and so the applied force needed to get it moving

---

### Static Friction Force Formula


##### Static friction force equation

- The **maximum magnitude** of the static friction force exerted on an object is the **product** of the **normal force** the surface exerts on the object and the **coefficient of static friction**
- The possible magnitudes of static friction are given by the inequality:

$$
|\vec F_{f,s}|\leq\mu_s|\vec F_N|
$$

- Where:
  - $|\vec F_{f,s}|$ is the magnitude of the static friction force, measured in newtons.
  - $\mu_{s}=$ coefficient of static friction
  - ${\vec{F}}_{\mathbf{N}}={\vec{F}}_{\mathbf{N}}=$ normal force between the two contact surfaces, measured in *N*
  - ⩽ means less than or equal to

##### Coefficient of kinetic vs static friction

- The **coefficient of static friction** is typically **greater** than the **coefficient of kinetic friction** for a given pair of surfaces
  - As explained in the Static friction study guide, the **maximum** force of static friction is greater than the force of kinetic friction

$$
|\vec F_{f,s,\max}|=\mu_s|\vec F_N|
$$

rearranged to show that the coefficient of static friction is greater

$$
|\stackrel{\sim}{F}_{\scriptscriptstyle f,k}|\;<\;|\vec{F}_{\scriptscriptstyle f,S,\mathrm{max}}|
$$

$$
|\mu_{k}\vec{F}_{\mathrm{N}}|<|\mu_{s}\vec{F}_{\mathrm{N}}|
$$

$$
|\mu_{k}\stackrel{\sim}{K}_{\mathrm{N}}|<|\mu_{s}\stackrel{\sim}{F}_{\mathrm{N}}|
$$

$$
|\mu_{k}|<|\mu_{s}|
$$

##### Worked Example

An object of mass *20 kg* is at rest on a rough horizontal surface. When a force of *50 N* is applied, the object is on the point of its threshold of motion and will not move. When a force of *40 N* is applied, this force is enough to keep it moving at a constant velocity.

Show that for the object $|\mu_k|<|\mu_s|$.

**Answer:**

**Step 1: Draw a free-body diagram of the two scenarios**

  - When the object is at its threshold of motion, the magnitude of the static frictional force is equal to the magnitude of the applied force
  - When the object is moving at a constant velocity, the kinetic frictional force is equal to the applied force

> **Figure:** A block at rest with 50N applied force, and in motion with 40N applied force, depicting static and kinetic friction thresholds.

**Step 2: Determine the magnitudes of friction and the normal force in each scenario**

  - The surface is horizontal and the object has no vertical acceleration, so the normal force balances the gravitational force

The normal force is the same in each scenario. On a horizontal surface, $|\vec F_N|=mg$.

$$
|\vec{F}_{\mathrm{N}}|=20\times9.8
$$

$$
|{\vec{F}}_{N}|=196\,\mathrm{N}
$$

  - At the threshold of motion

$$
\sqrt[[object Object]]{F!}=|F_{F,s}|=|H_{\bar{s}}^{\vec{F}}{}_{\mathrm{N}}|=50\,\mathrm{N}
$$

  - Moving at constant velocity

For applied force, $F$, $|F|=|F_{f,k}|=|\mu_k\vec F_N|=40\,\mathrm N$.

**Step 3: Calculate the coefficients of static and kinetic friction**

  - At the threshold of motion

$$
50\,=\,196|\mu_{s}|
$$

$$
|\mu_{s}|={\frac{50}{196}}
$$

$$
|\mu_{s}|=0.26
$$

  - Moving at constant velocity

$$
40=\ 196\Big|\mu_{k}\Big|
$$

$$
|\mu_{k}|=.\frac{40}{196}
$$

$$
|\mu_{k}|=0.20
$$

**Step 4: Compare the coefficients of static and kinetic friction**

$$
0.26>0.20
$$

$$
|\mu_{s}|>|\mu_{k}|
$$

---

### Slipping & Sliding


##### Conditions for slipping & sliding

- **Slipping** and **sliding** refer to situations in which **two surfaces** are **moving relative** to each other
  - **Sliding** occurs when two surfaces in contact move relative to each other and kinetic friction applies
  - **Slipping** is a special case of sliding and occurs when an object that normally rolls does not, as covered in the study guide on Rolling
- **Static friction** can act on an object that is **rolling without slipping**, because the point of contact is instantaneously at rest relative to the surface
  - Considering a rotating bike wheel, each point on the wheel makes contact with one point on the road as it rolls along

##### Slipping

- **Slipping** occurs when the **point of contact** of an object that would normally roll moves **relative to the surface**
  - The translational and rotational motion can no longer be directly related: the speed of the **center of mass** is not equal to *rω*, where *r* is the radius and *ω* is the angular speed
  - When the brakes are applied hard to a bike wheel the surface of the wheel **slides** over the ground and **kinetic friction** now applies
- Static friction adopts the value and direction required to **prevent** an object from **slipping or sliding** on a surface

##### Derived equation

- There exists a **maximum value** for which **static friction** will **prevent** an object from **slipping** on a given surface

$$
|{\stackrel{\sim}{F}}_{f,S,\operatorname*{max}}|=\,|\mu_{s}{\vec{F}}_{\mathrm{N}}|
$$

##### Derivation

**Step 1: Identify the fundamental principle**

- The static friction force equation is:

$$
|\vec F_{f,s}|\leq\mu_s|\vec F_N|
$$

- Where:
  - $|\vec F_{f,s}|$ is the magnitude of the static friction force, measured in newtons.
  - $\textstyle{\mathit{H}}_{S}$ = coefficient of static friction
  - ${\vec{F}}_{\mathbf{N}}$ = normal force between the two contact surfaces, measured in newtons (*N*)

**Step 2: Apply the specific conditions**

- The **magnitude of static friction** applied on an object **increases** until it reaches the **point of slipping**
- When an object is **right on the point of slipping** static friction is at its **maximum** magnitude
  - Equal in magnitude and opposite in direction to any applied force
- The inequality means that the **maximum value of static friction** is **equal to** the product of the coefficient of static friction and the normal force

$$
|\vec F_{f,s}|\leq\mu_s|\vec F_N|
$$

two surfaces can exert

  - If the force needed to prevent slipping is greater than this, the surfaces slip and kinetic friction acts instead

---

## Spring Forces

### Hooke's Law


##### Ideal spring

- When a spring is neither stretched nor compressed, it is at its **relaxed length**
  - The spring exerts **no force**
- When a spring is stretched or compressed, its **change in length** (extension or

compression), $\Delta\vec{x}$ , is measured from its relaxed length

The spring will exert a force, $\vec F_s$, that acts to return it to its relaxed length.

> **Figure:** Diagram showing forces on a spring in three states: relaxed, stretching, and compression. Arrows indicate applied force (F), spring force (Fs) and change in length (Δx)

> **Caption:** ***A spring is at its relaxed length when it is not stretched or compressed. When it is stretched or compressed, the force it exerts acts to return it to its relaxed length.***

- An **ideal spring** is a spring that has negligible mass and exerts a force that is proportional to the change in its length as measured from its relaxed length
- This can be expressed as:

$$
\vec{F}_{\widetilde{\cal S}}\propto-\Delta\vec{x}
$$

- Where:
  - $\vec{F}_{s}$ = force exerted by a spring, in *N*
  - $\Delta\vec{x}$ = change in length of the spring, in *m*
- The minus sign shows that the force exerted by a spring is a **restoring** force as it acts to return the spring to its relaxed length

##### Hooke's law

- When an object is placed on an ideal spring, the spring will exert a force on the object
- For an ideal spring:

$$
\vec{F}_{s}\propto-\Delta\vec{x}
$$

- Where:
  - $\vec{F}_{s}$ = force exerted by a spring, in *N*
  - $\Delta\vec{x}$ = change in length of the spring, in *m*
- This can be rewritten using a proportionality constant, called the **spring constant**, to show the magnitude of this force
- This equation is known as **Hooke's law**:

$$
\vec{F}_{S}\,=\,-\,k\,\Delta\vec{X}
$$

- Where:
  - $\vec{F}_{s}$ = force exerted by a spring, in *N*
  - *k* = spring constant, in *N*/*m*
  - $\Delta\vec{x}$ = change in length, in *m*
- The force that is exerted by an ideal spring on an object is a **restoring** force
- Hooke's law applies to both **extensions** and **compressions**:
  - The extension of an object is determined by how much it has **increased** in length
  - The compression of an object is determined by how much it has **decreased** in length
- The extension, *Δx* , is the difference between the **relaxed** and **stretched** length

$$
\text{extension}=\text{stretched length}-\text{relaxed length}
$$

- A common mistake is to use the total length of the spring in Hooke's law instead of its **change in length**, *Δx*
  - For example, a spring with a relaxed length of 0.20 m that is stretched to a length of 0.25 m has an extension of 0.05 m, not 0.25 m

> **Figure:** Diagram showing a spring system with a load hanging from it, labeled with relaxed length, displacement (Δx), spring force (Fs) upward, and weight (Fg) downward.

> **Caption:** ***The force exerted by an ideal spring acting on the object is toward the equilibrium position of the object-spring system***

- For an object hanging at rest from a vertical spring, the net force on the object is zero, so the spring force balances the gravitational force:

$$
|\Delta\vec x|=\frac{mg}{k}
$$

$$
|\Delta\vec{x}|\,=\,\frac{m g}{k}
$$

- A **spring scale** uses this idea to measure a **force**: its spring stretches until the spring force balances the force pulling on the hook, and the scale reads the magnitude of that force
  - A spring scale measures force, not torque
  - It reads the weight of a hanging object only when the scale alone holds the object at rest

##### Force versus extension graphs

- The relationship between force and the change in length from its relaxed length is shown on a **force versus extension graph**
  - For an ideal spring, this is a linear relationship shown as a straight-line graph which passes through the origin

##### Calculating the spring constant from a force versus extension graph

> **Figure:** Two graphs compare force vs. extension and extension vs. force. Left: Force vs. extension with large k having a steeper slope. Right: Extension vs. force with large k having a less steep slope.

> **Caption:** ***The spring constant is the slope of a force versus extension graph, or 1 ÷ slope of an extension versus force graph***

- The **stiffer** the spring, the **greater** the spring constant and vice versa
  - This means that **more** force is required per meter of extension compared to a less stiff spring
- When force is plotted against extension, the steeper the slope of the line, the larger the spring constant and the stiffer the spring

> **Figure:** Diagram comparing two springs with weights, showing spring A with a small spring constant and spring B with a large spring constant. Spring B is stiffer.

> **Caption:** ***Spring B has a larger spring constant than Spring A, therefore Spring B needs more force per unit extension (it is stiffer)***

##### Worked Example

A spring is attached to a ceiling. A lightweight hanger is attached to the lower end of the spring, and the bottom of the hanger is 1.20 m above the floor.

A 0.40 kg object is placed on the hanger and allowed to come to rest. The bottom of the hanger is now 0.85 m above the floor.

What is the spring constant of the spring?

**A.***1*.*1 N*/*m*

**B.** *3*.*3 N*/*m*

**C.** *4*.*6 N*/*m*

**D.** *11 N*/*m*

**Answer:**

The correct answer is D

**Step 1: List the known quantities**

- Mass of object, *m* = *0*.*40 kg*
- Height of the hanger before the object is added = 1.20 m
- Height of the hanger with the object at rest = 0.85 m
- Acceleration due to gravity, $g=9.8\;\mathrm{m/s^{2}}$

**Step 2: Calculate the change in length of the spring**

$$
|\Delta\vec{x}|\;=\;1.20\,-\,0.85\,=\,0.35\,\mathrm{m}
$$

**Step 3: Apply Hooke's law to the object at rest**

- The object is at rest, so the magnitude of the force exerted by the spring equals the magnitude of the gravitational force on the object

$$
k|\Delta\vec x|=mg
$$

$$
k\,=\,\frac{m g}{|\Delta\vec{x}|}
$$

$$
k={\frac{0.40\times9.8}{0.35}}
$$

$$
k=\ 1\ N/{\bf m}
$$

- The answer is therefore **D**

---

## Circular Motion

### Uniform Circular Motion


##### Period and frequency of uniform circular motion

- An object traveling in a **circular path** at a **constant linear speed** is traveling in **uniform circular motion**
  - The revolution of an object traveling in a circular path at a constant linear speed can be described using **period** and **frequency**
- The time to complete one full circular path, **one full rotation**, or a full cycle of oscillatory motion is defined as **period**, *T*
- The rate at which an object is completing revolutions is defined as **frequency**, *f*
- The equation linking period and frequency is:

$$
T={\frac{1}{F}}
$$

- Where:
  - *T* = period, measured in *s*
  - *f* = frequency, measured in *Hz*
- For an object traveling at a **constant linear speed,** *v*, in a **circular path**, the **period** is given by the equation

$$
T={\frac{2\,\pi r}{\mathit{V}}}
$$

- Where:
  - *T* = period, measured in *s*
  - *r* = radius, measured in *m*
  - *v* = object's linear speed, measured in *m*/*s*
- The **velocity** is **tangential** to the circle of motion
  - The velocity is always at **right angles** to the radius of the circle

> **Figure:** Diagram illustrating uniform circular motion, showing velocity 'v' at right angles to the radius at four positions around the circle, constant linear speed, radius 'r' and circumference formula 2πr.

> **Caption:** ***An object rotating in uniform circular motion completes one revolution of the circumference of the circle in period T***

##### Derived equation

- For an object traveling at a **constant linear speed** *v* in a **circular path**, the **period** is given by the equation

$$
T={\frac{2\pi\mathbf{r}}{V}}
$$

##### Derivation

**Step 1: Identify the fundamental principle**

- The equation linking period and frequency is given by

$$
T={\frac{1}{\ell}}
$$

- Where:
  - *T* = period, measured in *s*
  - *f* = frequency, measured in *Hz*

**Step 2: Apply the specific conditions**

- The frequency is the number of revolutions completed per unit time
- The equation linking period and frequency means there is one revolution in period *T*
- In circular motion, one revolution covers the distance of the circumference of the circle
  - The circumference of a circle of radius, *r*, is given by the equation

The circumference of a circle is $2\pi r$.

- Average speed is calculated using the equation

$$
\operatorname{average\;speed}={\frac{\operatorname{totaldistance\;trave}}{\operatorname{total\;time\;taken}}}
$$

- So the linear speed *v* is given by the equation

$$
v={\frac{2\pi r}{T}}
$$

- Where
  - linear speed *v* is equivalent to average speed, measured in *m*/*s*
  - the circumference of a circle is equivalent to the total distance traveled, measured in *m*
  - period is equivalent to the total time taken, measured in *s*
- Rearrange to make period *T* the subject:

$$
T={\frac{2\pi r}{\mathit{v}}}
$$

##### Worked Example

The London Eye is a giant Ferris wheel in the city of London that was built as part of the millennium celebrations. It rotates slowly enough so people on board can observe what is happening in the city below. The radius of the London Eye is 67.5 m and it takes 30 minutes to complete one full rotation.

Which of the following is the linear speed of the London Eye?

**A.***0*.*24 m*/*s*

**B.** *0*.*47 m*/*s*

**C.** *14*.*13 m*/*s*

**D.***848 m*/*s*

**Answer:**

The correct answer is A

**Step 1: List the known quantities**

- Radius of London Eye, *r* = *67*.*5 m*
- Period of rotation, *T* = *30 minutes* = *30* × *60* = *1800 s*

**Step 2: Substitute the known quantities into the equation for linear speed**

$$
v={\frac{2\pi\mathbf{r}}{T}}
$$

$$
V=~\frac{2\,\pi(67.5)}{1\,800}
$$

$$
v\,=\,0.24\:\mathrm{m/s}
$$

- The answer is therefore **A**

##### Examiner Tips and Tricks

An object in uniform circular motion travels at a **constant linear speed** but at a

**changing linear velocity,** $\vec{V}$ . This is because the **direction** of motion is **constantly changing**.

---

### Acceleration in Circular Motion


##### Centripetal acceleration

- **Centripetal acceleration** is the **component** of an **object’s acceleration** directed **toward the center** of the **object’s circular path**
  - Centripetal acceleration is **always** directed toward the center of an object’s circular path along the radius of the circle
- According to Newton's second law the **centripetal force** that produces the centripetal acceleration is also directed toward the **center of the circle**

> **Figure:** Circular motion diagram explaining centripetal force (F) and acceleration (a) perpendicular to direction of travel (V), with velocity tangent to the circle.

> **Caption:** ***Centripetal acceleration and centripetal force both act toward the center of the circle of an object undergoing uniform circular motion***

- Centripetal acceleration can result from a **single force**, **more than one force**, or **components of forces** exerted on an object in circular motion
  - The centripetal force can be **any type of force**, depending on the situation, which keeps an object moving in a circular path
- **Examples** of a **single force** producing the centripetal acceleration of an object in circular motion include:
  - **Tension** in a string keeping a ball secured to its end in horizontal circular motion
  - **Gravitational force** keeping the moon in orbit around the Earth
  - **Friction** between car tires and the ground keeping a car on the road as it turns a corner
  - **Electrostatic force** keeping an electron in orbit around a nucleus

> **Figure:** The forces on a ball in circular motion. An arrow indicates the direction of velocity, another shows the force and acceleration, and a person demonstrates the motion.

> **Caption:** ***Tension is the centripetal force in the string keeping the ball in horizontal uniform circular motion***

- **Examples** of **more than one force** producing the centripetal acceleration of an object in circular motion include:
  - **Tension** in a string keeping a ball secured to its end and **gravitational force** when the ball is swung in a vertical circle
  - **Gravitational force** and the **normal force** exerted on a carriage performing a loop the loop in a vertical circle on a track
- Examples of **components of forces** exerted on an object in circular motion include:
  - The **static friction** and **normal force components** of a car on a banked, curved road
  - The **tension component** of a conical pendulum

##### Examiner Tips and Tricks

Centripetal force is not a separate force, so never draw it on a free-body diagram. Draw only the real forces, such as the gravitational force, tension, the normal force and friction, each as its own arrow starting on the object. An extra arrow labeled "centripetal force" can cost you points.

##### Centripetal acceleration equation

- The **magnitude of centripetal acceleration** for an object moving in a circular path is the **ratio** of the object’s **tangential speed squared** to the **radius of the circular path**
- The magnitude of the centripetal acceleration is given by the equation:

$$
a_{c}=\frac{V^{2}}{r}
$$

- Where:
  - ${\mathcal{A}}_{c}$ = magnitude of the centripetal acceleration, measured in $\scriptstyle\mathrm{m/s^{2}}$
  - *v* = tangential or linear speed, measured in *m*/*s*
  - *r* = radius of circular path, measured in *m*

##### Examiner Tips and Tricks

The radius is the full distance from the center of the circle to the object. For an object on the end of a stretched spring, the radius is the spring's unstretched length plus the stretch, but the spring force depends only on the stretch. Don't use the full length in Hooke's law.

##### Net acceleration

##### Tangential acceleration

- **Tangential acceleration** is the **rate** at which an object’s **speed changes** and is directed **along the tangent** to the object’s circular path
  - In a circular path, an object's speed along the tangent to the circular path is also known as its linear speed
  - The velocity is always at right angles to the centripetal acceleration, which acts along the radius of the circle
- **Instantaneous speed** is the speed at which an object travels in each **instant** of time
- When an object's speed changes, its instantaneous speeds at two instants of time are different
  - The change in speed can be found using the equation

$$
\Delta\,v=\,v_{2}-\,v_{1}
$$

- Where:
  - ∆*v* is the change in speed, measured in *m*/*s*
  - ${\cal V}_{1}$ is the initial speed, measured in *m*/*s*
  - $V_{\mathit{2}}$ is the final speed, measured in *m*/*s*
- Instantaneous speeds ${\cal V}_{1}$ and $V_{\mathit{2}}$ are at different positions on the circular path

##### Change in instantaneous speed

> **Figure:** A circle with center A and radius r. Points B and C on the circle form a triangle with A. Arrows indicate v1, v2, Δv, Δr, and Δs.

> **Caption:** ***Instantaneous speeds v1 and v2 are shown as tangents to the circle center A at points B and C***

- The **rate** at which an object's speed changes is given by the change in speed over the time interval, ∆*t*
- So **tangential** or linear **acceleration** is given by the equation:

$$
a\,=\,{\frac{\Delta\,V}{\Delta\,t}}
$$

- Where:
  - *a* = tangential acceleration, measured in $\scriptstyle\mathbf{m}/\mathbf{s}^{2}$
  - ∆*v* = change in speed, measured in *m*/*s*
  - ∆*t* = time interval, measured in *s*

##### Net acceleration

- The **net acceleration** of an object moving in a circle is the **vector sum** of the **centripetal acceleration** and **tangential acceleration**
- The net acceleration of an object moving in a circular path is given by the equation

$$
\vec{a}_{\mathrm{net}}=\vec{a}_{c}+\vec{a}_{t}
$$

- Centripetal and tangential accelerations are, by definition, perpendicular
- This means the magnitude of net acceleration can be found using

$$
|\vec{a}_{\mathrm{net}}|^{2}\,=\,|\vec{a}_{\mathrm{\scriptsize~c}}|^{2}\,+\,|\,\vec{a}_{\mathrm{\scriptsize~t}}|^{2}
$$

$$
|{\widetilde{a}}_{\mathrm{net}}|=\sqrt{(\frac{V^{2}}{T})^{2}+(\frac{\Delta\,V}{\Delta\,t})^{2}}
$$

---

### Circular Motion in a Vertical Loop


- An object such as a ball on a string is an example of circular motion in a vertical loop
- The forces acting on the ball are:
  - **tension** in the string
  - gravitational force acting straight downward
- As the ball moves around the circle:
  - the **direction** of the tension will change continuously
  - the **magnitude** of the tension will change continuously, reaching:
    - a **maximum** value at the **bottom**
    - a **minimum** value at the **top**
- The **direction** of the **gravitational force** on the ball **never changes**
  - Therefore, the **net force** on the ball **changes** depending on its **position** as it rotates around the circle

##### Forces in a vertical circle

> **Figure:** An object in circular motion has forces and velocities at the top and bottom of its path. The gravitational force on the object (Fg=mg), tension (T), radius (r), and angle (θ) are labeled.

> **Caption:** ***Gravitational force is constant for an object rotating in a vertical circle but tension changes depending on the position of the object within the circle***

- To find the tension, apply Newton's second law along the radius, taking the direction **toward the center** of the circle as positive
- At the **bottom** of the loop, the tension acts **upward** (toward the center) and the gravitational force acts **downward** (away from the center):

$$
T-\,m g\,=\,\frac{m V^{2}}{r}
$$

$$
T=\ m g+\frac{m v^{2}}{r}
$$

- So, at the bottom, the tension is **greater** than the weight of the ball, even though the ball is not speeding up or slowing down at that instant
- At the **top** of the loop, the tension and the gravitational force both act **downward** (toward the center):

$$
T+\,m g\,=\,\frac{m V^{2}}{r}
$$

$$
T={\frac{m V^{2}}{r}}\,-\,m g
$$

- So, at the top, the tension is **less** than at the bottom, and it falls to **zero** when the ball moves at the minimum speed

##### Minimum speed

- At the **top** of a **vertical, circular loop**, an object requires a **minimum speed** to maintain circular motion
- At this **minimum speed**, the **tension** in the string is **zero** at the top of the circular loop
- At the top of the loop at this **minimum speed**, the **gravitational force** is the **only force** that **causes** the **centripetal acceleration**
  - So, *a* = *g*

##### Forces at the top of a vertical circle

> **Figure:** A pendulum in circular motion with forces labeled. The tension (T) acts along the string of length (r), and gravitational force (mg) acts downward.

> **Caption:** ***At the top of a vertical circle both tension and gravitational force act downward toward the center of the circle***

##### Derived equation

- The **minimum speed** required to maintain circular motion at the **top** of the circular loop is given by:

$$
V={\sqrt{g r}}
$$

- Where:
  - *v* = minimum speed at the top of the vertical circular loop, measured in *m*/*s*
  - *g* = acceleration due to gravity at Earth's surface, measured in $\operatorname{In}/_{\mathrm{S}}^{2}$
  - *r* = radius of circle, measured in *m*

##### Derivation:

**Step 1: Identify the fundamental principles**

- Newton's second law

$$
\vec{F}_{\mathrm{net}}=m\vec{a}
$$

- Where:
  - ${\vec{F}}_{\mathrm{net}}$ = net centripetal force exerted on the object
  - *m* = mass of the object
  - $\vec{d}$ = centripetal acceleration of the object
- The net force in this case is the gravitational force or the **weight** force
- The acceleration in this case is the acceleration due to gravity at the Earth's surface
- Therefore:

$$
\mathrm{weight}\,=\,\vec{F}_{g}\,=\,m g
$$

- Where:
  - $\vec{F}_{g}$ = gravitational force exerted on the object
  - *m* = mass of the object
  - *g* = acceleration due to gravity
- The magnitude of the centripetal acceleration of an object moving in a circular path is given by:

$$
a_{c}=\frac{V^{2}}{r}
$$

- Where:
  - ${\mathcal{A}}_{c}$ = magnitude of the centripetal acceleration
  - *v* = tangential or linear speed
  - *r* = radius of circular path

**Step 2: Apply the specific conditions**

- When an object is moving in a circular loop, the **net centripetal force** is calculated using the **tangential speed** and the **radius** of the **circular loop**
  - Substitute the centripetal acceleration into Newton's second law

$$
\vec{F}_{\mathrm{net}}=\,m\!(\frac{V^{2}}{T})
$$

- At the **top** of a vertical circular loop, the **gravitational force** is the **only force** that **causes** the **centripetal acceleration**
  - The tension in the string is zero

$$
\vec{F}_{\scriptscriptstyle F}=\vec{F}_{\mathrm{net}}
$$

$$
m g\,=\,m\biggl(\frac{V^{2}}{T}\biggr)
$$

**Step 3: Rearrange to obtain an equation for the minimum speed at the top of a vertical circular loop**

$$
mg=m\left(\frac{v^2}{r}\right)
$$

$$
g=\frac{v^2}{r}
$$

$$
\ g r=\ V^{2}
$$

$$
V={\sqrt{g r}}
$$

##### Worked Example

A bucket of mass 8.0 kg is filled with water and is attached to a string of length 0.5 m.

What is the minimum speed the bucket must have at the top of the circle so no water spills out?

> **Figure:** A bucket at the top of a dashed circular path, on a string 0.5 m long that runs down to the center of the circle

**A.***2*.*21 m*/*s*

**B.** *3*.*16 m*/*s*

**C.** *6*.*32 m*/*s*

**D.***50 m*/*s*

**Answer:**

The correct answer is A

**Step 1: Draw the forces on the bucket at the top**

> **Figure:** A bucket at the top of a vertical circle of radius 0.5 m, with the gravitational force mg acting downward toward the center of the circle

- At the minimum speed, the tension in the string is zero at the very top

**Step 2: Recall the equation for minimum speed at the top of the vertical loop**

$$
V={\sqrt{g r}}
$$

**Step 3: Substitute in values to calculate**

$$
V=\,\sqrt{9_{\circ}8\,\times\,0.\Sigma}\;=\;2.2\ 1\,\mathrm{m/s}
$$

---

### Circular Motion Examples


##### Banked surface

- A **banked surface**, normally a road or track, is a **curved surface** where the **outer edge** is raised **higher than** the **inner** edge
  - The purpose of this is to make it **safer** for objects to travel on the curved road at a reasonable speed **without skidding**
- The **steeper** the banked curve the **greater the speed** an object can travel around the curve without sliding up or down

##### Banked surface with friction

- For an object moving on a banked surface with friction:

The gravitational force, $\vec F_g$, acts vertically downward.

The normal force, $\vec F_N$, acts perpendicular to the surface.

Friction acts parallel to the surface, either up or down the slope depending on the situation.

depending on the situation

The centripetal force, $\vec F_c$, is the net force directed horizontally toward the center.

circle

##### Forces acting on an object on a banked surface

> **Figure:** A car on an inclined plane, shows forces: gravitational downward, frictional leftward, normal upward, with angle of incline indicated.

> **Caption:** ***Frictional forces act parallel to and normal forces act perpendicular to the angle of the slope***

- There are two types of friction to consider

Static friction $\vec F_{f,s}$ prevents the car from skidding.

$$
{\mathrm{Kin}}\mathrm{exic~friCtiOn}\vec{F}_{F,k}~\mathrm{aCt}\mathrm{s}\,\mathrm{i}\mathrm{i}\tau\,|\}\mathrm{e}~C\mathrm{a}\mathrm{i}\,\mathrm{s}\,\mathrm{s}\,\mathrm{s}\,\mathrm{s}\,\mathrm{s}\,\mathrm{s}\,\mathrm{s}\,\mathrm{l}\mathrm{d}\mathrm{Q}\,\mathrm{l}\mathrm{l}\tau\mathrm{g}
$$

- If an object remains at the **same position** up the slope of the banked surface while undergoing **uniform circular motion** then **only static friction** is present

##### Kinetic versus static friction on a tire

> **Figure:** Comparision of skidding and rolling wheels. Skidding shows kinetic friction (Fk) opposing wheel movement. Rolling shows static friction (Fs) preventing slippage.

> **Caption:** ***Kinetic friction acts when the tire is skidding but static friction acts when the tire is rolling***

- **Components** of the **static friction** force and the **normal force** can contribute to the **net centripetal force** producing the **centripetal acceleration** of an object traveling in a circle on a **banked surface**
  - The **net centripetal force** acts **horizontally** toward the center of the circle
- At its **ideal speed**, an object can travel around the banked curve with **no friction** needed: the horizontal component of the normal force alone provides the centripetal acceleration

##### Faster than ideal speed

- When the object is moving **faster than** the ideal speed, static **friction acts down** the banked surface
  - The static friction **prevents** the object from **skidding upward**

##### Components of forces at faster than ideal speed

> **Figure:** Forces on an inclined plane, showing gravitational force (mg) downward, normal force (F_N) perpendicular, and frictional force (F_s) opposing motion.

> **Caption:** ***The net centripetal force is the horizontal component of static friction and the normal force***

##### Slower than ideal speed

- When the object is moving **slower than** the ideal speed, static **friction acts up** the banked surface, so its horizontal component points away from the center of the circle
  - The static friction **prevents** the object from **skidding downward**

##### Examiner Tips and Tricks

You only need to describe banked curves with friction qualitatively, such as which way static friction acts. Calculations are limited to ideally banked curves, where no friction is needed.

##### Components of forces at slower than ideal speed

> **Figure:** A car on a banked road. Static friction points up the slope and the normal force is perpendicular to it. The diagram resolves each force into horizontal and vertical components. Weight acts vertically downward.

> **Caption:** ***The net centripetal force is the horizontal component of static friction and the normal force***

##### Ideally banked surfaces

- An **ideally banked surface** has an angle of incline *θ* so an object can negotiate the curve at a **certain speed without** the need for **friction**
- For an object moving on an ideally banked surface without friction

The gravitational force $\vec F_g$ acts vertically downward.

The normal force $\vec F_N$ acts perpendicular to the surface.

The centripetal force $\vec F_c$ is the net horizontal force directed toward the center of the circle.

circle

- The **net centripetal force** is given by the equation

$$
\vec{F}_{c}=\vec{F}_{N}\sin\theta
$$

##### Components of the normal force on an ideally banked surface

> **Figure:** A car on a sloped road showing forces. Vectors indicate gravity (mg), normal force (FN), and components of the normal force (FN cosθ and FN sinθ), with a labeled angle θ.

> **Caption:** ***A car on an ideally banked surface remains on a banked surface due to the horizontal component of the normal force***

##### Worked Example

What angle of an ideally banked road allows a car traveling at *40 m*/*s* to negotiate a curve of radius *100 m* without relying on friction?

**A.***0*.*00* °

**B.** *0*.*03* °

**C.** *2*.*29* °

**D.***58*.*5*°

**Answer:**

The correct answer is D

**Step 1: Analyze the scenario**

- The car is on an ideally banked road, so there is negligible friction
- Therefore, the centripetal force acting toward the center of the curve must be equal to the horizontal component of the normal force on the car

**Step 2: List the known quantities**

- Tangential speed of car, *v* = *40 m*/*s*
- Radius of curve, *r* = *100 m*
- Acceleration due to gravity at Earth's surface, $g=9.8\,\mathrm{m/s^2}$

**Step 3: Determine an expression for the centripetal force as the horizontal component of the normal force**

$$
\vec{F}_{c}=\vec{F}_{N}\sin\theta
$$

$$
\ddot{F}_{c}={\frac{m v^{2}}{r}}
$$

$$
\vec{F}_{N}\sin\theta=\frac{m V^{2}}{r}\exp{(1)}
$$

**Step 4: Determine an expression for the vertical forces, which are balanced**

$\vec{F}_{N}\cos\theta\,=\,m_{\mathcal{S}}$ **eq (2)**

Step 5: Combine equations (1) and (2) to obtain an expression in terms of $\theta$ without the normal force $F_N$.

$$
\frac{\mathrm{eq}(1)}{\mathrm{eq}(2)}\,=\,\frac{\vec{F}_{N}\,\mathrm{sin}\ \theta}{\vec{F}_{N}\,\mathrm{cos}\ \theta}\,=\,\frac{m v^{2}}{r}\frac{1}{m g}
$$

$$
\tan\theta={\frac{V^{2}}{g r}}
$$

**Step 6: Substitute in the known quantities to obtain the angle of the ideally banked road**

$$
\theta\,=\,\tan^{-1}(\frac{V^{2}}{g T})
$$

$$
\theta=\tan^{-1}(\frac{40^{2}}{9.8\times100})
$$

$$
\theta\,=\,58.5^{\circ}
$$

- The answer is therefore **D**

##### Examiner Tips and Tricks

The normal force magnitude, $|\vec F_N|$, is not equal to the car’s weight $mg$, so it cannot be substituted for it.

calculated without the angle of the incline.

##### Conical pendulum

- A **conical pendulum** consists of a mass set in **horizontal circular motion** suspended on the end of a light inextensible string **fixed** from a **central point above**
  - For example, a fairground ride or a ball suspended on a string

> **Figure:** Eight people are seated on swings attached to a central pole, which rotates to lift and spin the riders in the air. The swing ride creates a circular motion.

> **Caption:** ***This fairground ride is an example of a conical pendulum where the passengers are suspended from a fixed point and undergo horizontal circular motion***

- It is **assumed** that:
  - the string is **massless**
  - the string cannot be stretched
  - air resistance is **negligible**
- The behavior of a conical pendulum is similar to that of an object on an **ideally banked surface** where there is no friction
  - The **normal force** of the banked surface on the object is **equivalent** to the **tension** in the string
- A **component of tension** contributes to the **net force** producing **centripetal acceleration** experienced by a conical pendulum
  - The **tension** and the **gravitational force** do not act along the same line, so they cannot cancel: the vertical component of tension balances the gravitational force,

and the horizontal component of tension is the net force, producing the **centripetal acceleration**

- A conical pendulum experiences the following forces:

The gravitational force, $\vec F_g$, acts vertically downward.

The tension force, $\vec F_T$, acts along the string, at angle $\theta$ to the vertical.

The centripetal force, $\vec F_c$, is the net force directed horizontally toward the center.

circle

- The **horizontal net centripetal force** is given by the equation:

$$
\vec{F}_{c}=\vec{F}_{T}\sin\theta
$$

- The **vertical component** of the **tension** in the string is **equal** to the **gravitational force** acting on the mass

$$
\vec{F}_{g}=\,m g\,=\,\vec{F}_{T}\cos\theta
$$

> **Figure:** A pendulum showing forces: tension (F_T) acting at an angle θ, with its components F_T cos θ (vertical) and F_T sin θ (horizontal), and weight (F_g = mg) acting downward.

> **Caption:** ***The tension component in the string can be resolved horizontally to calculate the net centripetal force acting on the mass***

##### Worked Example

A conical pendulum has mass $m$ suspended by a light, inextensible string of length $h$ with tension $F_T$. The string makes angle $\theta$ with the vertical as the mass moves in a horizontal circle.

motion of radius, *r* with tangential velocity, *v*.

> **Figure:** A conical pendulum with a mass m has forces T (tension), mg (gravity), angle θ, radius r, string length l, and height h with circular trajectory.

Verify that the period of revolution of the conical pendulum is given by the equation

$$
T=2\,\pi\,\sqrt{\frac{h}{g}}
$$

**Answer:**

**Step 1: Analyze the scenario and determine the required equations**

  - The following forces are present on a conical pendulum system

For the conical pendulum, weight acts downward with magnitude $F_g=mg$; the vertical tension component is $F_T\cos\theta$; and the horizontal tension component supplies the centripetal force: $F_T\sin\theta=F_c$.

$$
F_c=\frac{mv^{2}}{r}
$$

The period is circumference divided by tangential speed: $T=\frac{2\pi r}{v}$. Then resolve the tension into its horizontal component to find the centripetal force.

$$
\vec{F}_{T}\sin\theta=\frac{m v^{2}}{r}\exp{(1)}
$$

**Step 3: Determine an expression for the vertical forces, which are balanced**

$\vec{F}_{T}\cos\theta=\ m\varrho$ **eq (2)**

Step 4: Combine equations (1) and (2) to obtain an expression in terms of $\theta$ without the tension force, $F_T$.

$$
\frac{\mathrm{eq}(1)}{\mathrm{eq}(2)}\,=\,\frac{\vec{F}_{T}\sin\theta}{\vec{F}_{T}\cos\theta}\,=\,\frac{m v^{2}}{r}\frac{1}{m g}
$$

$$
\tan\theta={\frac{V^{2}}{g r}}
$$

$$
V={\sqrt{\ g r\tan\theta}}
$$

**Step 5: Determine an expression for** *tan θ* **in terms of** *h* **and** *r*

$$
\tan\theta=\frac{\mathrm{opposite}}{\mathrm{adjacent}}=\frac{r}{h}
$$

**Step 6: Combine the equations to obtain an expression for** *v* **in terms of** *g***,** *h* **and** *r*

$$
V={\sqrt{g r{({\frac{T}{h}})}}}
$$

$$
V={\sqrt{\frac{g r^{2}}{h}}}
$$

$$
V\,=\,\,T_{\sqrt{\frac{\,\varrho\,}{\cal h}}}
$$

**Step 7: Substitute the expression for** *v* **into the time period equation**

$$
T={\frac{2\pi r}{\cal V}}
$$

$$
T=\,\,{2\pi}_{T}^{\mathrm{~}\frac{\star}{\star}}\,\,\,\bigg(_{T}\sqrt{\frac{\varrho}{\cal h}}\,\bigg)
$$

$$
T=\,2\pi\,\sqrt{\frac{h}{\sigma}}\,\thinspace{\mathrm{as\,reculirece}}
$$

---

### Kepler's Third Law


A satellite of mass *m* follows a circular orbit of radius *r* around a much more massive planet of mass *M*, as shown in Figure 1. Gravity supplies the inward force that keeps the satellite in orbit.

> **Figure:** A satellite of mass m is to the right of a central body of mass M at a center-to-center distance r. Its velocity is tangent to the circular path and gravity points toward the center.

> **Caption:** The velocity points along the tangent. Gravity points along the radius toward the central body.

##### Orbital period and radius

For objects orbiting the same massive body, Kepler’s third law relates the **orbital period** (the time for one revolution) to the **orbital radius** (the distance between the two centers).

$$
T^{2}\propto r^{3}
$$

$$
T^{2}=\frac{4\pi^{2}r^{3}}{GM}
$$

Use seconds for *T*, meters for *r*, and kilograms for the central mass *M*. The gravitational constant is *G* = 6.67 × 10<sup>−11</sup> N·m<sup>2</sup>/kg<sup>2</sup>.

##### Deriving the period from Newton’s laws

For a satellite moving at speed *v*, write Newton’s second law in the radial direction. The magnitude of the gravitational force is *GMm*/*r*<sup>2</sup>. The acceleration toward the center is *v*<sup>2</sup>/*r*.

$$
\frac{GMm}{r^{2}}=\frac{mv^{2}}{r}
$$

Cancel the satellite mass and multiply both sides by *r*. The result gives the speed at each radius. For example, quadrupling the radius halves the speed.

$$
v^{2}=\frac{GM}{r},\qquad v=\sqrt{\frac{GM}{r}}
$$

One revolution covers a distance of 2π*r* in time *T*. Substitute that distance divided by the period for *v*.

$$
v=\frac{2\pi r}{T}
$$

$$
\left(\frac{2\pi r}{T}\right)^{2}=\frac{GM}{r}
$$

After squaring, multiply both sides by *rT*<sup>2</sup> and divide by *GM*.

$$
T^{2}=\frac{4\pi^{2}r^{3}}{GM}
$$

The satellite mass has canceled. Two satellites of different masses have the same period when they follow the same circular orbit around the same much larger body.

##### Worked example

Planets A and B orbit the same star. Their orbital radii are *r* and 6*r*, respectively. Which expression equals the period of A divided by the period of B?

- A. $\frac{1}{\sqrt[3]{6}}$
- B. $\frac{1}{\sqrt{6}}$
- C. $\frac{1}{\sqrt[3]{6^2}}$
- D. $\frac{1}{\sqrt{6^3}}$

**Solution**

Both planets orbit the same star, so the factor involving *G* and *M* cancels in the ratio. Taking the square root of Kepler’s law gives a period proportional to the radius raised to the 3/2 power.

$$
\frac{T_A}{T_B}=\sqrt{\frac{r_A^3}{r_B^3}}=\frac{1}{\sqrt{6^3}}
$$

**Answer D.** Planet A is closer to the star, so its period is shorter and the ratio is less than one.

---

