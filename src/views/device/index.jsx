import React from 'react'
import { Route, Switch } from 'react-router-dom'

const Insert = React.lazy(() => import('./insert'))
const Update = React.lazy(() => import('./update'))
const View = React.lazy(() => import('./view'))

const Permission = ({ SESSION }) => {
  return (
    <Switch>
      {/* <Route path={`/device`} render={props => <Device {...props} {...SESSION} />} /> */}
      <Route path={`/device/update/:uuid`} render={props => <Update {...props} {...SESSION} />} />
      <Route path={`/device/insert`} render={props => <Insert {...props} {...SESSION} />} />
      <Route path={`/`} render={props => <View {...props} {...SESSION} />} />

    </Switch>
  )
}

export default Permission